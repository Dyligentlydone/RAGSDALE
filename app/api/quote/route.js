import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import crypto from "crypto";
import path from "path";

export const runtime = "nodejs";

const sanitizeFilename = (name) =>
  name.replace(/[^a-z0-9_.-]/gi, "_").toLowerCase();

const buildS3Client = () => {
  if (!process.env.S3_BUCKET) return null;
  return new S3Client({
    region: process.env.S3_REGION || "us-east-1",
    endpoint: process.env.S3_ENDPOINT || undefined,
    credentials: {
      accessKeyId: process.env.S3_ACCESS_KEY_ID || "",
      secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || "",
    },
    forcePathStyle: Boolean(process.env.S3_ENDPOINT),
  });
};

const uploadToS3 = async (file) => {
  const client = buildS3Client();
  if (!client || !file) return null;

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  const ext = path.extname(file.name || "");
  const safeName = sanitizeFilename(file.name || "upload");
  const key = `quotes/${Date.now()}-${crypto.randomUUID()}${ext || ""}`;

  await client.send(
    new PutObjectCommand({
      Bucket: process.env.S3_BUCKET,
      Key: key,
      Body: buffer,
      ContentType: file.type || "application/octet-stream",
    })
  );

  const baseUrl = process.env.S3_PUBLIC_BASE_URL;
  if (!baseUrl) {
    return {
      key,
      name: safeName,
      size: buffer.length,
    };
  }

  return {
    key,
    name: safeName,
    size: buffer.length,
    url: `${baseUrl.replace(/\/$/, "")}/${key}`,
  };
};

export async function POST(request) {
  try {
    const formData = await request.formData();

    const name = formData.get("name");
    const email = formData.get("email");
    const phone = formData.get("phone");
    const company = formData.get("company");
    const product = formData.get("product");
    const quantity = formData.get("quantity");
    const size = formData.get("size");
    const deadline = formData.get("deadline");
    const finish = formData.get("finish");
    const message = formData.get("message");
    const file = formData.get("file");

    const attachmentInfo = file && file.size ? await uploadToS3(file) : null;

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: process.env.SMTP_USER
        ? {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          }
        : undefined,
    });

    const quoteTo = process.env.QUOTE_TO || "info@ragsdaledesign.com";
    const fromAddress = process.env.SMTP_FROM || quoteTo;

    const subject = `New Quote Request - ${product || "Custom"}`;

    const html = `
      <h2>New Quote Request</h2>
      <p><strong>Name:</strong> ${name || ""}</p>
      <p><strong>Email:</strong> ${email || ""}</p>
      <p><strong>Phone:</strong> ${phone || ""}</p>
      <p><strong>Company:</strong> ${company || ""}</p>
      <p><strong>Product:</strong> ${product || ""}</p>
      <p><strong>Quantity:</strong> ${quantity || ""}</p>
      <p><strong>Size:</strong> ${size || ""}</p>
      <p><strong>Finish:</strong> ${finish || ""}</p>
      <p><strong>Deadline:</strong> ${deadline || ""}</p>
      <p><strong>Notes:</strong> ${message || ""}</p>
      ${
        attachmentInfo
          ? `<p><strong>File:</strong> ${attachmentInfo.name} (${Math.round(
              (attachmentInfo.size || 0) / 1024
            )} KB)</p>
             ${attachmentInfo.url ? `<p><a href="${attachmentInfo.url}">Download file</a></p>` : ""}`
          : ""
      }
    `;

    await transporter.sendMail({
      from: fromAddress,
      to: quoteTo,
      replyTo: email || undefined,
      subject,
      html,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: error.message || "Failed to submit quote." },
      { status: 500 }
    );
  }
}

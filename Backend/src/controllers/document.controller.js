const documentModel = require("../models/document.model");

async function createDocumentController(req, res) {
  const title = req.body.title?.trim();
  const description = req.body.description?.trim() || "";

  if (!title) {
    return res.status(400).json({ message: "Please provide a title." });
  }

  if (title.length > 120 || description.length > 2000) {
    return res.status(400).json({
      message: "The title or description is too long.",
    });
  }

  if (!req.file) {
    return res.status(400).json({ message: "Please select a PDF file." });
  }

  if (req.file.buffer.subarray(0, 5).toString() !== "%PDF-") {
    return res
      .status(400)
      .json({ message: "The uploaded file is not a valid PDF." });
  }

  const document = await documentModel.create({
    owner: req.user.id,
    title,
    description,
    fileName: req.file.originalname,
    fileSize: req.file.size,
    fileData: req.file.buffer,
  });

  res.status(201).json({
    message: "PDF saved successfully.",
    document: {
      id: document.id,
      title: document.title,
      description: document.description,
      fileName: document.fileName,
      fileSize: document.fileSize,
      createdAt: document.createdAt,
    },
  });
}

async function listDocumentsController(req, res) {
  const documents = await documentModel
    .find({ owner: req.user.id })
    .select("-fileData")
    .sort({ createdAt: -1 });

  res.status(200).json({ documents });
}

async function downloadDocumentController(req, res) {
  const document = await documentModel.findOne({
    _id: req.params.id,
    owner: req.user.id,
  });

  if (!document) {
    return res.status(404).json({ message: "PDF not found." });
  }

  const safeFileName = document.fileName.replace(/[\r\n"\\]/g, "_");
  res.set({
    "Content-Type": "application/pdf",
    "Content-Disposition": `attachment; filename="${safeFileName}"`,
    "Content-Length": document.fileSize,
    "Cache-Control": "private, no-store",
    "X-Content-Type-Options": "nosniff",
  });
  res.status(200).send(document.fileData);
}

module.exports = {
  createDocumentController,
  listDocumentsController,
  downloadDocumentController,
};

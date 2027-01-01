const { Router } = require("express");
const multer = require("multer");
const authMiddleware = require("../middleware/auth.middleware");
const documentController = require("../controllers/document.controller");

const documentRouter = Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
});

function parsePdfUpload(req, res, next) {
  upload.single("file")(req, res, (error) => {
    if (error instanceof multer.MulterError) {
      const status = error.code === "LIMIT_FILE_SIZE" ? 413 : 400;
      const message =
        error.code === "LIMIT_FILE_SIZE"
          ? "PDF files must be 10 MB or smaller."
          : "The PDF upload could not be processed.";
      return res.status(status).json({ message });
    }

    if (error) {
      return next(error);
    }

    next();
  });
}

documentRouter.use(authMiddleware.authUser);
documentRouter.get("/", documentController.listDocumentsController);
documentRouter.post(
  "/",
  parsePdfUpload,
  documentController.createDocumentController,
);
documentRouter.get("/:id/file", documentController.downloadDocumentController);

module.exports = documentRouter;

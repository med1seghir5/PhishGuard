import type { Request, Response } from "express";
import { analyzeMail } from "../services/analyseEmail.js";

export const analyse = async (
  req: Request,
  res: Response
) => {
  try {
    console.log("===== NEW REQUEST =====");

    console.log("FILE RECEIVED:", req.file);

    if (!req.file) {
      return res.status(400).json({
        message: "email file is required",
      });
    }

    const emailContent =
      req.file.buffer.toString("utf-8");

    console.log(
      "EMAIL LENGTH:",
      emailContent.length
    );

    const result = await analyzeMail(
      emailContent
    );

    console.log("AI RESULT:", result);

    return res.status(200).json({
      message: "email analysed successfully",
      result,
      isSpam:
        result.classification === "spam",
    });

  } catch (error) {
    console.error("BACKEND ERROR:");
    console.error(error);

    return res.status(500).json({
        message: error instanceof Error
        ? error.message
        : "error analyse email",
    });
    }
};
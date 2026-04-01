import { body } from "express-validator";

export const createDoubtRules = [
  body("title").trim().isLength({ min: 3 }).withMessage("Title required"),
  body("description").trim().isLength({ min: 10 }).withMessage("Description min 10 chars"),
  body("subject").trim().isLength({ min: 2 }).withMessage("Subject required"),
  body("isAnonymous").optional().isBoolean(),
];

export const statusRules = [
  body("status").isIn(["open","answered"]).withMessage("Invalid status"),
];

import Doubt from "../models/Doubt.js";
import { generateHint } from "../services/groqService.js";
import { sendEmail } from "../services/resendService.js";

export async function listDoubts(req, res, next){
  try{
    // Teacher can view all
    // Student can view only own doubts
    const filter = req.user.role === "teacher" ? {} : { createdBy: req.user._id };

    const items = await Doubt.find(filter)
      .populate("createdBy", "name email role")
      .sort({ createdAt: -1 });

    res.json(items);
  }catch(err){ next(err); }
}

export async function createDoubt(req, res, next){
  try{
    const { title, description, subject, isAnonymous } = req.body;

    // Groq AI hint on submission
    const aiHint = await generateHint({ title, description, subject });

    const item = await Doubt.create({
      title,
      description,
      subject,
      isAnonymous: !!isAnonymous,
      aiHint,
      createdBy: req.user._id
    });

    res.status(201).json(item);
  }catch(err){ next(err); }
}

export async function updateStatus(req, res, next){
  try{
    const { id } = req.params;
    const { status } = req.body;

    const item = await Doubt.findById(id).populate("createdBy", "email name");
    if(!item){ res.status(404); throw new Error("Doubt not found"); }

    item.status = status;
    await item.save();

    // optional: email student
    if(status === "answered"){
      await sendEmail({
        to: item.createdBy.email,
        subject: "Your doubt has been answered ✅",
        html: `<p>Hello ${item.createdBy.name},</p><p>Your doubt <b>${item.title}</b> is marked as answered.</p>`
      }).catch(() => {});
    }

    res.json(item);
  }catch(err){ next(err); }
}

export async function deleteDoubt(req, res, next){
  try{
    const { id } = req.params;

    const item = await Doubt.findById(id);
    if(!item){ res.status(404); throw new Error("Doubt not found"); }

    if(item.status !== "answered"){
      res.status(400);
      throw new Error("Only answered doubts can be deleted");
    }

    await Doubt.findByIdAndDelete(id);
    res.json({ message: "Deleted" });
  }catch(err){ next(err); }
}

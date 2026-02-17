import type { Context } from "hono";
import { v7 as uuidv7 } from "uuid";
import { R2Provider } from "../../../providers/r2/r2.provider.ts";
import { ImageModuleModel } from "./image-module.schema.ts";

export class ImageModuleController {
  private r2Provider: R2Provider;

  constructor() {
    this.r2Provider = new R2Provider();
  }

  async getUploadUrl(context: Context) {
    const body = await context.req.json();
    const contentType = body.contentType;

    if (!contentType) {
      return context.json({ error: "ContentType is required" }, 400);
    }

    const extension = contentType.split("/")[1] || "bin";
    const key = `blog/images/${uuidv7()}.${extension}`;

    const uploadUrl = await this.r2Provider.getUploadUrl(key, contentType);
    const publicUrl = this.r2Provider.getPublicUrl(key);

    const image = await ImageModuleModel.create({
      url: publicUrl,
    });

    return context.json({
      uploadUrl,
      publicUrl,
      _id: image._id,
    });
  }
}

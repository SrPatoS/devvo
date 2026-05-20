import type { ApiResponse } from "../../../application/api/application.api.ts";
import { BannerResponseModuleModel } from "../../banner-response-module/banner-response-module.schema.ts";
import { BannerModuleModel, BannerPlacement } from "../banner-module.schema.ts";

export class BannerListActiveUseCase {
  async handle(userId: string): Promise<ApiResponse> {
    const now = new Date();

    const banners = await BannerModuleModel.find({
      isActive: true,
      placement: BannerPlacement.HOME_TOP,
      $and: [
        { $or: [{ startsAt: null }, { startsAt: { $lte: now } }] },
        { $or: [{ endsAt: null }, { endsAt: { $gte: now } }] },
      ],
    })
      .sort({ priority: -1, createdAt: -1 })
      .lean();

    const bannerIds = banners.map((banner) => banner._id.toString());
    const responses = await BannerResponseModuleModel.find({
      userId,
      bannerId: { $in: bannerIds },
      isActive: true,
    }).lean();

    const completedBannerIds = new Set(
      responses.map((response) => response.bannerId)
    );

    return {
      success: true,
      data: banners.map((banner) => ({
        id: banner._id.toString(),
        title: banner.title,
        description: banner.description,
        icon: banner.icon,
        ctaLabel: banner.ctaLabel,
        actionUrl: banner.actionUrl,
        placement: banner.placement,
        rewardXp: banner.rewardXp,
        rewardLabel: banner.rewardLabel,
        backgroundColor: banner.backgroundColor,
        accentColor: banner.accentColor,
        isCompleted: completedBannerIds.has(banner._id.toString()),
      })),
    };
  }
}

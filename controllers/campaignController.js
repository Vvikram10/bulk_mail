import Campaign from "../models/campaign.model.js";
import emailQueue from "../queues/emailQueue.js";
import Template from "../models/template.model.js";
import Contact from "../models/contact.model.js";
import EmailLog from "../models/emaillog.model.js";

export const createCampaign = async (req, res) => {
  try {
    const { name, templateId, contactIds } = req.body;
    const campaign = await Campaign.create({
      user: req.user._id,
      name,
      template: templateId,
      contacts: contactIds,
    });
    res.json(campaign);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

export const sendCampaign = async (req, res) => {
  try {
    const { campaignId } = req.body;
    const campaign = await Campaign.findById(campaignId).populate("template contacts");

    campaign.status = "sending";
    await campaign.save();

    for (const contact of campaign.contacts) {
      await emailQueue.add("sendEmail", {
        to: contact.email,
        subject: campaign.template.subject,
        template: campaign.template.body,
        variables: { name: contact.name, company: contact.company },
      });
      await EmailLog.create({ campaign: campaign._id, to: contact.email, subject: campaign.template.subject });
    }

    res.json({ msg: "Campaign queued" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

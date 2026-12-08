import type { Request, Response } from "express"
import { UniqueConstraintError, ValidationError } from "sequelize"
import { Offer } from "../models/index.ts"

export class OfferController {
  private readonly generateCode: () => string

  constructor(generateCode: () => string) {
    this.generateCode = generateCode
  }

  public createOffer = async (req: Request, res: Response) => {
    const { name, discountPercentage } = req.body

    for (let attempt = 0; attempt < 5; attempt++) {
      try {
        const offer = await Offer.create({
          name,
          discountPercentage,
          code: this.generateCode(),
          isUsed: false,
        })
        return res.status(201).json(offer)
      } catch (er) {
        console.log("internal server error" + er)
        if (er instanceof UniqueConstraintError) continue
        if (er instanceof ValidationError) {
          return res.status(400).json({ message: er.message })
        }
        return res.status(500).json({ message: "internal server error" })
      }
    }

    return res.status(500).json({ message: "could not generate a unique code" })
  }

  public getOffers = async (_req: Request, res: Response) => {
    try {
      const offers = await Offer.findAll({
        where: { isUsed: false },
        order: [["id", "ASC"]],
        attributes: ["id", "name", "code", "discountPercentage", "isUsed"],
      })
      return res.status(200).json(offers)
    } catch (er) {
      console.log("internal server error" + er)
      return res.status(500).json({ message: "internal server error" })
    }
  }
}
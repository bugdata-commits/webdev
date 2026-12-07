import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { getDb } from "./db";
import { enquiries } from "../drizzle/schema";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  enquiries: router({
    submit: publicProcedure.input(z.object({businessName:z.string().trim().min(1).max(180),contactName:z.string().trim().min(1).max(180),email:z.string().trim().max(254).optional().or(z.literal("")),phone:z.string().trim().max(40).optional(),businessType:z.string().trim().max(180).optional(),services:z.array(z.string().max(80)).min(1).max(9),problem:z.string().trim().min(12).max(4000),outcome:z.string().trim().min(8).max(2500),budget:z.string().max(80).optional(),preferredContact:z.enum(["email","whatsapp","phone"])}).refine(x=>!!x.email||!!x.phone,{message:"Provide an email address or phone number."})).mutation(async({input})=>{const db=await getDb();if(!db)throw new Error("Enquiry service is unavailable. Please contact Bugdata by phone or WhatsApp.");await db.insert(enquiries).values({...input,email:input.email||null,phone:input.phone||null,businessType:input.businessType||null,budget:input.budget||null,services:JSON.stringify(input.services)});return {success:true};}),
  }),
  // TODO: add feature routers here, e.g.
  // todo: router({
  //   list: protectedProcedure.query(({ ctx }) =>
  //     db.getUserTodos(ctx.user.id)
  //   ),
  // }),
});

export type AppRouter = typeof appRouter;

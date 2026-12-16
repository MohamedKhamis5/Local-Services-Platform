const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const {
  conn,
  userModel: User,
  serviceModel: Service,
  Offer,
  Booking,
  Review,
} = require("./db/db");
async function seed() {
  if (!process.env.DEMO_PASSWORD)
    throw Error(
      "Set DEMO_PASSWORD in backend/.env for a private demo database",
    );
  await conn();
  await Promise.all(
    [User, Service, Offer, Booking, Review].map((m) => m.init()),
  );
  const accounts = [
    "admin",
    "provider1",
    "provider2",
    "customer1",
    "customer2",
  ];
  const emails = accounts.map((x) => x + "@maharty.test");
  const password = await bcrypt.hash(process.env.DEMO_PASSWORD, 10);
  await mongoose.connection.transaction(async (session) => {
    if (await User.exists({ email: { $in: emails } }).session(session)) {
      console.log("Demo email already present. Left data unchanged.");
      return;
    }
    const users = [];
    for (const [i, login] of accounts.entries()) {
      const role = login.replace(/\d/, "");
      users.push(
        await new User({
          role,
          email: emails[i],
          password,
          fname: ["مدير", "خالد", "منى", "أحمد", "سلمى"][i],
          lname: "علي",
          city: "دمياط",
          phone: "+20101111111" + i,
          bdate: "1996-01-01",
          ...(role === "provider" && {
            profession: "صيانة منزلية",
            serviceArea: "دمياط",
            experienceYears: 4,
            bio: "صيانة وتشطيبات",
          }),
        }).save({ session }),
      );
    }
    const jobs = [];
    for (const [i, title] of [
      "صيانة تكييف",
      "دهان غرفة",
      "تركيب باب",
      "إصلاح تسريب",
      "صيانة لوحة الكهرباء",
    ].entries()) {
      jobs.push(
        await new Service({
          requesterId: users[3 + (i % 2)].id,
          title,
          category: [
            "cooling",
            "paint",
            "carpentry",
            "plumbing",
            "electricity",
          ][i],
          description: title + " في شقة سكنية",
          location: ["دمياط الجديدة", "المنصورة", "بورسعيد"][i % 3],
          date: new Date(Date.now() + (i === 4 ? -2 : i + 1) * 86400000),
          time: "14:00",
          budget: 500,
          status: i === 4 ? "completed" : i === 3 ? "quoted" : "open",
        }).save({ session }),
      );
    }
    for (const i of [3, 4]) {
      const s = jobs[i],
        terms = {
          serviceId: s.id,
          providerId: users[i - 2].id,
          price: 400,
          date: s.date,
          time: s.time,
        };
      const o = await new Offer({
        ...terms,
        message: "متاح في الموعد المطلوب",
        status: i === 4 ? "accepted" : "pending",
      }).save({ session });
      if (i === 4) {
        const b = await new Booking({
          ...terms,
          offerId: o.id,
          customerId: s.requesterId,
          status: "completed",
          paymentStatus: "paid",
        }).save({ session });
        await new Review({
          bookingId: b.id,
          customerId: b.customerId,
          providerId: b.providerId,
          rating: 5,
          comment: "خدمة ممتازة",
        }).save({ session });
      }
    }
    console.log("Created demo accounts", emails);
  });
}
seed()
  .catch((e) => {
    console.error(
      e.name,
      e.message.startsWith("Set DEMO")
        ? e.message
        : "Seed failed. Check connection and replica set.",
    );
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());

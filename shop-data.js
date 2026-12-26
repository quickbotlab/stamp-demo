/*
  Shop details, products, sizes and ink colours.
  This is the only file to change when something in the shop changes:
  edit the text between the quotes, save, and reload the page.
*/
window.SHOP = {
  name: "Your Stamp Shop",
  phone: "+91 00000 00000",
  whatsapp: "", // digits only, with the country code. Left empty, the visitor picks the chat.
  email: "orders@example.com",
  address: "Shop 12, Sample Market, Gwalior",
  hours: "Monday to Saturday, 10 am to 7 pm",

  inks: [
    { name: "Blue", color: "#2340b4" },
    { name: "Violet", color: "#5b2c96" },
    { name: "Black", color: "#1c1c1f" },
    { name: "Red", color: "#c4212d" },
    { name: "Green", color: "#0c7440" }
  ],

  // shape: "rect" uses w and h, "round" uses w as the diameter. All sizes are in millimetres.
  products: [
    {
      id: "self",
      name: "Self-inking",
      text: "A pad inside the stamp inks it again after every press. Made for stamping many papers in a row.",
      use: "Invoices, delivery notes, front desk",
      sizes: [
        { shape: "rect", w: 38, h: 14 },
        { shape: "rect", w: 47, h: 18 },
        { shape: "rect", w: 58, h: 22 },
        { shape: "rect", w: 70, h: 30 },
        { shape: "round", w: 40, h: 40 }
      ]
    },
    {
      id: "pre",
      name: "Pre-inked",
      text: "The ink sits inside the stamp face, so there is no pad to press. Gives the finest print for small letters and logos.",
      use: "Logos, signatures, small text",
      sizes: [
        { shape: "rect", w: 45, h: 15 },
        { shape: "rect", w: 60, h: 25 },
        { shape: "rect", w: 30, h: 30 },
        { shape: "round", w: 42, h: 42 }
      ]
    },
    {
      id: "rubber",
      name: "Rubber",
      text: "A handle and a rubber face, used with a separate ink pad. Change the ink colour by changing the pad.",
      use: "Company seals, packing, occasional use",
      sizes: [
        { shape: "rect", w: 50, h: 20 },
        { shape: "rect", w: 65, h: 30 },
        { shape: "rect", w: 75, h: 40 },
        { shape: "round", w: 38, h: 38 },
        { shape: "round", w: 50, h: 50 }
      ]
    }
  ]
};

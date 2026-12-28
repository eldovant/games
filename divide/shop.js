/* Where the game and its editions are. Edit with any text editor, no rebuild needed: keep the quotes, save, zip, upload.
   online    the official online game: the Online button leads there, and purchases are paid there.
             "off" hides everything about online play, for as long as there is no server
   till      the address of your till on Cloudflare: with it, people pay inside the game, without leaving the page
   game      the public address of the game, added to shared results. Empty means the online one
   user      your itch.io user name, as in https://NAME.itch.io
   currency  the currency of the prices below
   products  page: the last part of the address of each itch.io page (or the whole address)
             price: what that page asks. Pages on itch.io are optional: they add a second way to buy. */
window.DIVIDE_SHOP = {
  online: "off",
  till: "",
  game: "https://games.eldovant.com/divide",
  user: "",
  currency: "USD",
  products: {
    "porcelain-edition": { page: "", price: "17.99" },
    "four-seasons": { page: "", price: "7.99" },
    "set-observatory": { page: "", price: "5.99" },
    "set-lighthouse": { page: "", price: "4.99" },
    "set-abyss": { page: "", price: "4.99" },
    "set-foxfire": { page: "", price: "4.99" },
  },
};

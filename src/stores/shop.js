import { defineStore } from "pinia";
import crossBody from "../assets/pictures/crossBody handbag.jpeg";
import FNDEI from "../assets/pictures/FNDEI handbag.jpeg";
import leather from "../assets/pictures/leather handbag.jpeg";
import retro from "../assets/pictures/retro handbag.jpeg";
import qualityFashion  from "../assets/pictures/quality fashion handbag.jpeg";


export const useShopStore = defineStore("shop", {
  state: () => {
    return {
      forSale: [
        {
          id: "coat",
          title: "Cross Body Handbag",
          price: 8000,
          photo: crossBody,
          description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Condimentum mattis pellentesque id nibh. Varius duis at consectetur lorem donec massa sapien faucibus.",
        },
        {
          id: "heels",
          title: "FNDEI Handbag",
          price: 10000,
          photo: FNDEI,
          description: "Pellentesque sit amet porttitor eget dolor morbi. Cras pulvinar mattis nunc sed blandit. Sem fringilla ut morbi tincidunt.",
        },
        {
          id: "hoodie",
          title: "Leather Handbag",
          price: 15000,
          photo: leather,
          description: "Urna porttitor rhoncus dolor purus non enim praesent elementum. Morbi non arcu risus quis varius quam quisque id diam. Volutpat commodo sed egestas egestas fringilla phasellus faucibus.",
        },
        {
          id: "jacket",
          title: "Retro Handbag",
          price: 10000,
          photo: retro,
          description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Condimentum mattis pellentesque id nibh. Varius duis at consectetur lorem donec massa sapien faucibus.",
        },
        {
          id: "shirt",
          title: "Quality Fashion Handbag",
          price: 10000,
          photo: qualityFashion,
          description: "Pellentesque sit amet porttitor eget dolor morbi. Cras pulvinar mattis nunc sed blandit. Sem fringilla ut morbi tincidunt.",
        },
      ],
      cart: [],
      addedMessageShown: false,
    };
  },
  getters: {
    cartQuantity() {
      return this.cart.reduce((prev, curr) => {
        return prev + curr.quantity;
      }, 0);
    },
    cartSubtotal() {
      return this.cart.reduce((prev, curr) => {
        return prev + curr.price * curr.quantity;
      }, 0);
    },
    cartShipping() {
      return (Math.ceil(this.cartQuantity / 10)) * 500;
    },
    cartTax() {
      return (this.cartSubtotal * 0.08);
    },
    cartTotal() {
      return this.cartSubtotal + this.cartShipping + this.cartTax;
    },
  },
  actions: {
    addToCart(item) {
      const existingId = this.cart
        .findIndex((cartItem) => cartItem.id === item.id);

      if (existingId !== -1) {
        this.cart[existingId].quantity += 1;
      } else {
        this.cart.push({
          ...item,
          quantity: 1,
        });
      }

      this.addedMessageShown = true;

      setTimeout(() => {
        this.addedMessageShown = false;
      }, 2000);
    },
    removeItem(removedItem) {
      this.cart = this.cart.filter((item) => item.id !== removedItem.id);
    },
  },
});

import Nullstack, { NullstackClientContext, NullstackNode } from "nullstack";

import "../tailwind.css";
import ProductForm from "./ProductForm";
import ProductList from "./ProductList.tsx";

declare function Head(): NullstackNode;

class Application extends Nullstack {
  prepare({ page }: NullstackClientContext) {
    page.locale = "pt-BR";
  }

  renderHead() {
    return (
      <head>
        <link href="https://fonts.gstatic.com" rel="preconnect" />
        <link
          href="https://fonts.googleapis.com/css2?family=Crete+Round&family=Roboto&display=swap"
          rel="stylesheet"
        />
      </head>
    );
  }

  render() {
    return (
      <body class="bg-gray-900 text-white font-roboto">
        <Head />
        <ProductList route="/products" />
        <ProductForm route="/products/:id" />
      </body>
    );
  }
}

export default Application;

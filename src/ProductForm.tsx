import Nullstack from "nullstack";

class ProductForm extends Nullstack {
  name = "";
  price = 0;

  static async readProductById({ database, id }) {
    const [products] = await database.query(
      "SELECT * FROM products WHERE id=? LIMIT 1",
      [id]
    );
    return products[0];
  }

  async initiate({ params }) {
    if (params.id !== "new") {
      const product = await this.readProductById({ id: params.id });
      this.name = product.name;
      this.price = product.price;
    }
  }

  static async createProduct({ database, name, price }) {
    await database.query("INSERT INTO products(name, price) VALUES (?,?)", [
      name,
      price,
    ]);
  }

  static async updateProduct({ database, name, price, id }) {
    await database.query("UPDATE products SET name=?, price=? WHERE id=?", [
      name,
      price,
      id,
    ]);
  }

  async submit({ params, router }) {
    if (params.id === "new") {
      await this.createProduct({
        name: this.name,
        price: this.price,
      });
    } else {
      await this.updateProduct({
        name: this.name,
        id: params.id,
        price: this.price,
      });
    }
    router.url = "/products";
  }

  render() {
    return (
      <div class="w-full max-w-md mx-auto mt-10 bg-gray-800 rounded-lg shadow p-8">
        <h1 class="text-2xl font-bold mb-6 text-center text-white">
          Product Form
        </h1>
        <form onsubmit={this.submit}>
          <div class="mb-5">
            <label
              class="block text-gray-300 text-sm font-semibold mb-2"
              for="name"
            >
              Name
            </label>
            <input
              id="name"
              class="w-full px-4 py-2 rounded bg-gray-900 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-green-500 transition"
              placeholder="Enter product name"
              bind={this.name}
            />
          </div>
          <div class="mb-6">
            <label
              class="block text-gray-300 text-sm font-semibold mb-2"
              for="price"
            >
              Price
            </label>
            <input
              id="price"
              type="number"
              step="0.1"
              class="w-full px-4 py-2 rounded bg-gray-900 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-green-500 transition"
              placeholder="Enter product price"
              bind={this.price}
            />
          </div>
          <button
            class="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded transition focus:outline-none focus:ring-2 focus:ring-green-400"
            type="submit"
          >
            Submit
          </button>
        </form>
      </div>
    );
  }
}
export default ProductForm;

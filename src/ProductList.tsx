import Nullstack from "nullstack";

class ProductList extends Nullstack {
  products = [];

  static async readProducts({ database }) {
    const [products] = await database.query("SELECT * FROM products");
    return products;
  }

  static async deleteProduct({ database, id }) {
    await database.query("DELETE FROM products WHERE id =?", [id]);
  }

  async initiate() {
    this.products = await this.readProducts();
  }

  handleEdit({ router, product }) {
    router.url = `/products/${product.id}`;
  }

  async handleDelete({ product }) {
    await this.deleteProduct({ id: product.id });
    await this.initiate();
  }

  render() {
    return (
      <div class="w-full max-w-3xl mx-auto mt-10">
        <h1 class="text-2xl font-bold mb-6 text-center">Product List</h1>
        <div class="overflow-x-auto rounded-lg shadow">
          <table class="min-w-full bg-gray-800 border border-gray-700">
            <thead>
              <tr>
                <th class="px-4 py-3 text-left text-xs font-semibold text-gray-300 uppercase bg-gray-700 border-b border-gray-600">
                  ID
                </th>
                <th class="px-4 py-3 text-left text-xs font-semibold text-gray-300 uppercase bg-gray-700 border-b border-gray-600">
                  Name
                </th>
                <th
                  class="px-2 py-3 bg-gray-700 border-b border-gray-600"
                  w
                  style="width:1px;"
                />
                <th
                  class="px-2 py-3 bg-gray-700 border-b border-gray-600"
                  style="width:1px;"
                />
              </tr>
            </thead>
            <tbody>
              {this.products.map((product) => (
                <tr class="hover:bg-gray-700 transition">
                  <td class="px-4 py-3 border-b border-gray-700 text-gray-200">
                    {product.id}
                  </td>
                  <td class="px-4 py-3 border-b border-gray-700 text-gray-200">
                    {product.name}
                  </td>
                  <td class="px-2 py-3 border-b border-gray-700">
                    <button
                      class="bg-red-600 hover:bg-red-700 text-white text-xs px-3 py-1 rounded transition focus:outline-none focus:ring-2 focus:ring-red-400"
                      onclick={this.handleDelete}
                      product={product}
                    >
                      excluir
                    </button>
                  </td>
                  <td class="px-2 py-3 border-b border-gray-700">
                    <button
                      class="bg-blue-600 hover:bg-blue-700 text-white text-xs px-3 py-1 rounded transition focus:outline-none focus:ring-2 focus:ring-blue-400"
                      onclick={this.handleEdit}
                      product={product}
                    >
                      editar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <a
          href="/products/new"
          class="inline-block mt-8 px-6 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded shadow transition focus:outline-none focus:ring-2 focus:ring-green-400"
        >
          Add Product
        </a>
      </div>
    );
  }
}

export default ProductList;

const backendDomain = "http://localhost:8080";

const SummaryApi = {
  signUp: {
    url: `${backendDomain}/api/signup`,
    method: "POST",
  },
  signIn: {
    url: `${backendDomain}/api/signin`,
    method: "POST",
  },
  current_user: {
    url: `${backendDomain}/api/user-details`,
    method: "GET",
  },
  logout_user: {
    url: `${backendDomain}/api/user-logout`,
    method: "GET",
  },
  allUsers: {
    url: `${backendDomain}/api/all-user`,
    method: "GET",
  },
  updatedUser: {
    url: `${backendDomain}/api/update-user`,
    method: "POST",
  },
  uploadProduct: {
    url: `${backendDomain}/api/upload-product`,
    method: "POST",
  },
  allProduct: {
    url: `${backendDomain}/api/get-product`,
    method: "GET",
  },
  updateProduct: {
    url: `${backendDomain}/api/update-product`,
    method: "POST",
  },
  // ✅ FIXED
  categoryProduct: {
    url: `${backendDomain}/api/category-product`,
    method: "GET",
  },
  // ✅ FIXED
  categoryWiseProduct: {
    url: `${backendDomain}/api/category-product`,
    method: "post",
  },
  productDetails: {
    url: `${backendDomain}/api/product-details`,
    method: "POST",
  },
  addToCartProduct: {
    url: `${backendDomain}/api/addtocart`,
    method: "post",
  },
  addToCartProductCount: {
    url: `${backendDomain}/api/countAddToCartProduct`,
    method: "get",
  },
  addToCartProductView: {
    url: `${backendDomain}/api/view-cart-product`,
    method: "GET",
  },
  updateCartProduct: {
    url: `${backendDomain}/api/update-cart-product`,
    method: "POST",
  },
  deleteCartProduct: {
    url: `${backendDomain}/api/delete-cart-product`,
    method: "POST",
  },
  searchProduct: {
    url: `${backendDomain}/api/search`,
    method: "GET",
  },
  filterProduct: {
    url: `${backendDomain}/api/filter-product`,
    method: "POST",
  },
};

export default SummaryApi;

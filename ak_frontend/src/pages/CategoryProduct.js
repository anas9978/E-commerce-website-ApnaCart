import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import productCategory from "../helpers/productCategory";
import VerticalCard from "../components/VerticalCard";
import SummaryApi from "../common";

const CategoryProduct = () => {
  const params = useParams();
  const [data, setData] = useState([]);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const location = useLocation();
  const urlSearch = new URLSearchParams(location.search);
  const urlCategoryListArray = urlSearch.getAll("category");
  const urlCategoryListObject = {};
  urlCategoryListArray.forEach((el) => {
    urlCategoryListObject[el] = true;
  });
  const [selectCategory, setSelectCategory] = useState(urlCategoryListObject);
  const [filterCategoryList, setFilterCategoryList] = useState([]);
  const fetchData = async () => {
    const response = await fetch(SummaryApi.filterProduct.url, {
      method: SummaryApi.filterProduct.method,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        category: filterCategoryList,
      }),
    });
    const dataResponse = await response.json();
    setData(dataResponse?.data || []);
  };
  const handleSelectCategory = (e) => {
    const { name, value, checked } = e.target;
    setSelectCategory((preve) => {
      return {
        ...preve,
        [value]: checked,
      };
    });
  };
  useEffect(() => {
    fetchData();
  }, [filterCategoryList]);
  useEffect(() => {
    const arrayCategory = Object.keys(selectCategory)
      .map((categoryName) => {
        if (selectCategory[categoryName]) {
          return categoryName;
        }
        return null;
      })
      .filter((el) => el);
    setFilterCategoryList(arrayCategory);
    const urlFormat = arrayCategory.map((el, index) => {
      if (arrayCategory.length - 1 === index) {
        return `category=${el}`;
      }
      return `category=${el}&&`;
    });
    navigate(`?${urlFormat.join("")}`, { replace: true });
    //product-category?category=mouse&&category=Mobile
  }, [selectCategory]);
  // {params?.categoryName}
  return (
    <div className="container mx-auto p-4">
      {/**dekstop version */}
      <div className="hidden lg:grid grid-cols-[200px,1fr]">
        {/**left side */}
        <div className="bg-white p-2 min-h-[calc(100vh-120px)] overflow-y-scroll">
          {/**Sort By */}
          <div className="">
            <h3 className="text-lg uppercase font-medium text-slate-500 border-b pb-1 border-slate-300">
              Sort by
            </h3>

            <form className="text-sm flex flex-col gap-2 py-2">
              <div className="flex items-center gap-3">
                <input type="radio" name="sort By" />
                <label>Price = Low to High</label>
              </div>

              <div className="flex items-center gap-3">
                <input type="radio" name="sort By" />
                <label>Price = High to Low</label>
              </div>
            </form>
          </div>
          {/**filter By */}
          <div className="">
            <h3 className="text-lg uppercase font-medium text-slate-500 border-b pb-1 border-slate-300">
              Category
            </h3>

            <form className="text-sm flex flex-col gap-2 py-2">
              {productCategory.map((categoryName, index) => {
                return (
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      name={"category"}
                      checked={selectCategory[categoryName?.value]}
                      value={categoryName?.value}
                      id={categoryName?.value}
                      onChange={handleSelectCategory}
                    />
                    <label htmlFor={categoryName?.value}>
                      {categoryName?.label}
                    </label>
                  </div>
                );
              })}
            </form>
          </div>
        </div>

        {/**right side */}
        <div>
          <div className="px-4">
            <p className="font-medium text-slate-800 texl-lg my-2">
              Search Result: {data.length}
            </p>
          </div>
          <div className="min-h-[calc(100vh-120px)] overflow-y-scroll max-h-[calc(100vh-120px)]">
            {data.length !== 0 && (
              <VerticalCard data={data} loading={loading} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryProduct;

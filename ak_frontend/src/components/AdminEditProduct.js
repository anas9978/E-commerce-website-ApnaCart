import React, { useState } from 'react'
import { CgClose } from "react-icons/cg";
import productCategory from '../helpers/productCategory';
import { FaCloudUploadAlt } from "react-icons/fa";
import uploadImage from '../helpers/uploadImage';
import DisplayImage from './DisplayImage';
import { MdDelete } from "react-icons/md";
import SummaryApi from '../common';
import {toast} from 'react-toastify'

const AdminEditProduct = (
    {
        onClose,
        productData,
        fetchdata
    }
) => {const [data, setData] = useState({
    ...productData,
    productName: productData?.productName,
    brandName: productData?.brandName,
    category: productData?.category,
    productImage: productData?.productImage ||[],
    description: productData?.description,
    price: productData?.price,
    sellingPrice: productData?.sellingPrice
  });
  const [fullScreenImage,setFullScreenImage]=useState('')
  const [openFullScreenImage,setOpenFullScreenImage]=useState(false)
  

  const handleOnChange = (e) => {
    const { name, value } = e.target;
      setData((prev) => ({
      ...prev,
      [name] : value
    }));
  };

  const handleUploadProduct = async (e) => {
    const file = e.target.files[0];
    
    const uploadImageCloudinary = await uploadImage(file);

    setData((prev) => ({
      ...prev,
      productImage: [...prev.productImage, uploadImageCloudinary.url]
    }));

    
  };
const handelDeletProductImage = async(index)=>{
  console.log("image index",index)
  const newProoductImage =[...data.productImage]
  newProoductImage.splice(index,1)
  setData((prev) => ({
      ...prev,
      productImage: [...newProoductImage]
    }));
}

const handelSubmit =async(e)=>{
  e.preventDefault()
  const response =await fetch(SummaryApi.updateProduct.url,{
    method :SummaryApi.updateProduct.method,
    credentials:'include',
    headers:{
      "content-type":"application/json"
    }
    ,
    body:JSON.stringify(data)
  })
  const responseData = await response.json()
  if(responseData.success){
    toast.success(responseData?.message)
    onClose()
    fetchdata()
  }
  if(response.error){
    toast.error(responseData?.message)
  }
} 
  return (
    <div className='fixed w-full h-full bg-slate-200 bg-opacity-35 top-0 left-0 flex justify-center items-center'>
      <div className='bg-white p-4 rounded w-full max-w-2xl h-full max-h-[80%] overflow-hidden'>
        {/* Header */}
        <div className='flex justify-between items-center pb-3'>
          <h2 className='font-bold text-lg'>Edit Product</h2>
          <div
            className='w-fit ml-auto text-2xl hover:text-red-600 cursor-pointer'
            onClick={onClose}
          >
            <CgClose />
          </div>
        </div>

        {/* Form */}
        <form className='grid p-4 gap-2 overflow-y-scroll h-full pb-5' onSubmit={handelSubmit}>
          <label htmlFor='productName'>Product Name :</label>
          <input
            type='text'
            id='productName'
            placeholder='Enter product name'
            name='productName'
            value={data.productName}
            onChange={handleOnChange}
            className='p-2 bg-slate-100 border rounded'
            required
          />

          <label htmlFor='brandName' className='mt-3'>Brand Name :</label>
          <input
            type='text'
            id='brandName'
            placeholder='Enter brand name'
            name='brandName'
            value={data.brandName}
            onChange={handleOnChange}
            className='p-2 bg-slate-100 border rounded'
            required
          />

          <label htmlFor='category' className='mt-3'>Category :</label>
          <select
            value={data.category}
            name='category'
            onChange={handleOnChange}
            className='p-2 bg-slate-100 border rounded'
            required
          >

            <option value={""} >Select Category</option>
            {
              productCategory.map((el, index) => (
              <option value={el.value} key={el.value + index}>{el.label}</option>
            ))}
          </select>

          {/* Image Upload */}
          <label htmlFor='uploadImageInput' className='mt-3'>Product Image :</label>
          <label htmlFor='uploadImageInput'>
            <div className='p-2 bg-slate-100 border rounded h-32 w-full flex justify-center items-center cursor-pointer'>
              <div className='bg-slate-200 flex justify-center items-center flex-col gap-2'>
                <span className='text-4xl'><FaCloudUploadAlt /></span>
                <p className='text-sm'>Upload Product Image</p>
                <input
                  type='file'
                  id='uploadImageInput'
                  className='hidden'
                  onChange={handleUploadProduct}
                  
                />
              </div>
            </div>
          </label>

          {/* Preview */}
          <div className='relative group'>
            {data?.productImage[0] ? (
             <div className="flex flex-wrap gap-3">
  {data.productImage.map((el, index) => (
    <div key={index} className="relative group">
      <img
        src={el}
        alt="product"
        width={80}
        height={80}
        className="bg-slate-100 border cursor-pointer"
        onClick={() => {
          setOpenFullScreenImage(true);
          setFullScreenImage(el);
        }}
        required
      />

      {/* Delete button on hover */}
      <div
        className="absolute bottom-0 right-0 p-1 text-white bg-red-600 rounded-full 
                   hidden group-hover:block cursor-pointer"
        onClick={() => handelDeletProductImage(index)}>
            <MdDelete size={18} />
          </div>
           </div>
            ))}
            </div>

            ) : (
              <p className='text-red-600 text-xs'>
                *Please upload product image
              </p>
            )}
          </div>
            <label htmlFor='price' className='mt-3'>Price :</label>
            <input
            type='number'
            id='price'
            placeholder='Enter Price'
            name='price'
            value={data.price}
            onChange={handleOnChange}
            className='p-2 bg-slate-100 border rounded'
            required
          />

          <label htmlFor='sellingPrice' className='mt-3'>Selling Price :</label>
            <input
            type='number'
            id='sellingPrice'
            placeholder='Enter Selling Price'
            name='sellingPrice'
            value={data.sellingPrice}
            onChange={handleOnChange}
            className='p-2 bg-slate-100 border rounded'
            required
          />

          <label htmlFor='description' className='mt-3'>Description :</label>
          <textarea 
          className='h-28 bg-slate-100 border resize-none p-1'
          placeholder='Enter Product Description' 
          rows={3} 
          onChange={handleOnChange} 
          name='description'
          value={data.description}
          >

          </textarea>


          <button className='px-3 py-2 bg-red-600 text-white rounded mt-4'>
            Update Product
          </button>
        </form>
      </div>
    
    {/***display image full screen*/}
    {
      openFullScreenImage && (
         <DisplayImage onClose={()=>setOpenFullScreenImage(false)} imgUrl={fullScreenImage}/>
      )
    }
   
    </div>
  )
}

export default AdminEditProduct
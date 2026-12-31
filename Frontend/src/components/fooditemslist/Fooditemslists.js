import React, { useContext, useEffect, useState } from 'react'
import './fooditemslist.css'
import { Storecontext } from '../../context/Storecontext'
import Fooditem from '../fooditem/Fooditem'
import Loader from '../loader/Loader'
import axios from 'axios'
import { Pagination } from '../pagination/Pagination'

const Fooditemslist = ({ category }) => {
  const { food_list, loader, setFoodList, setLoader, url } = useContext(Storecontext);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState();
  const fetchFoodList = async (pageNumber, category) => {
    const response = await axios.get(url + '/api/food/list', { params: { page: pageNumber, category: category } });
    if (response.data.success) {
      setFoodList(response.data.data);
      setTotalPages(response.data.totalPages);
      setLoader(false);
    }
    else {
      setLoader(true);
    }
  }

  useEffect(() => {
    fetchFoodList(page, category);
  }, [category, page])

  return loader ? (
    <div className='food-container'>
      <Loader />
    </div>) : (
    <div className='flex'>
      <div className="food-items-list-container">
        {food_list.map((item, index) => {
          if (category === "All" || category === item.category) {
            return (
              <Fooditem key={index} id={item._id} image={item.image} name={item.name} description={item.description} price={item.price} rating={item.rating} />
            )
          }
        })}
      </div>
      <div className='pagination-container'>
        <Pagination currentPage={page} onPageChange={setPage} totalPages={totalPages} />
      </div>
    </div>
  )

}

export default Fooditemslist
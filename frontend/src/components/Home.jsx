import React from 'react'
import Feed from './Feed'
import { Outlet } from 'react-router-dom'
import RisghtSidebar from './RisghtSidebar'
import useGetAllPost from '@/hooks/useGetAllPost'
import useGetSuggestedUser from '@/hooks/useGetSuggestedUsers'

const Home = () => {

  useGetAllPost()
  useGetSuggestedUser();

  return (
    <div className='flex'>
      <div className='flex-grow'>
        <Feed/>
        <Outlet/>
      </div>
      <RisghtSidebar/>
    </div>
  )
}

export default Home
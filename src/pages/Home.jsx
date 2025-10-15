import React from 'react'
import Movies from '../component/Movies'
import Banner from '../component/Banner'
import FilterBar from '../component/FilterBar'
import Question from '../component/Question'
import Service from '../component/Service'
import { useSelector } from 'react-redux';
import Search from '../component/Search'
const Home = () => {
  const { lightMode } = useSelector((state) => state.lightMode);

  return (
    <div className={`relative ${lightMode ? 'bg-[#111827] text-white' : 'bg-white text-black'}`}>
  <Banner/>
  <FilterBar/>
  <Search/>
      <Movies/>
      <Question/>
      <Service/>
    </div>
  )
}

export default Home
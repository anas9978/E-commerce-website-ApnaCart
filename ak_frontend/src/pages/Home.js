import React from 'react'
import CategoryList from '../components/CategoryList'
import BannerProduct from '../components/BannerProduct'
import HorizontalCardProduct from '../components/HorizontalCardProduct'
import VerticalCardProduct from '../components/VerticalCardProduct'


const Home = () => {
  return (
    <div>
      <CategoryList />
      <BannerProduct/>

      <HorizontalCardProduct category="airpods" heading="Top's Airpods" />
      <HorizontalCardProduct category="watches" heading="Popular's Watches" />
      <VerticalCardProduct category="mobile" heading="Mobiles"/>
      <VerticalCardProduct category="mouse" heading="Mouse"/>
       <VerticalCardProduct category="tv" heading="Televisions"/>
      < VerticalCardProduct category="camera" heading="Cemera & Photgraphy"/>
      < VerticalCardProduct category="earphones" heading="Wired Earphones"/>
      <VerticalCardProduct category="speakers" heading="Speakers"/>
      <VerticalCardProduct category="refrigerator" heading="Refrigerators"/>
      <VerticalCardProduct category="trimmers" heading="Trimmers"/>
      <VerticalCardProduct category="processor" heading="Processor"/>
      <VerticalCardProduct category="printers" heading="Printers"/>
          </div>
  )
}

export default Home
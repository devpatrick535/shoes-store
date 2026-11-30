
import {
  FaHeart,
  FaTruck,
  FaHeadphones,
  FaUndo,
  FaCreditCard,
  FaStar,
  FaPlus,
  IoCartSharp ,
 
} from "react-icons/fa";

function App() {
  return (
    <div className="bg-white text-black-800">

      <nav className="flex justify-between items-center px-10 py-5 shadow-md">
        <h1 className="text-2xl font-bold">
          Brand name<span className="text-orange-500">.</span>
        </h1>

        <div className="flex gap-8">
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Shop</a>
          <a href="#">Contact</a>
        </div>

        <div className="flex gap-5 items-center">
          <input
            type="text"
            placeholder="Search products..."
            className="border rounded-full px-4 py-2 w-40"
          />
          <FaHeart className="text-xl" />
         
        </div>
      </nav>

      <section className="text-center px-5 py-16 bg-white relative overflow-hidden">
        <h1 className="text-5xl font-bold">
          Step into Style <br /> & Comfort
        </h1>

        <p className="text-gray-500 mt-5">
          Discover the perfect shoes for every occasion.
          <br /> Comfort, quality and style in one place.
        </p>

        <div className="relative mt-8 flex justify-center items-center bg-white h-[350px] overflow-hidden">


        <h2 className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[150px] font-extrabold text-black-200 whitespace-nowrap z-0">

        SHOES
       </h2>

 
       <img
         src="https://images.pexels.com/photos/40850322/pexels-photo-40850322.jpeg"
         alt="Shoes"
         className="w-[500px] h-[300px] object-contain relative z-10"
      />

        </div>

        </section>

      <section className="grid grid-cols-4 gap-5 px-10 py-8">
        <div className="bg-gray-100 p-6 text-center rounded-lg">
          <FaCreditCard className="mx-auto text-3xl mb-3" />
          <h3 className="font-bold">All Payment Methods</h3>
          <p className="text-sm text-gray-500 mt-2">
            Easy and secure payments
          </p>
        </div>

        <div className="bg-gray-100 p-6 text-center rounded-lg">
          <FaHeadphones className="mx-auto text-3xl mb-3" />
          <h3 className="font-bold">Customer Services</h3>
          <p className="text-sm text-gray-500 mt-2">
            We are here to help you
          </p>
        </div>

        <div className="bg-gray-100 p-6 text-center rounded-lg">
          <FaUndo className="mx-auto text-3xl mb-3" />
          <h3 className="font-bold">Easy Returns</h3>
          <p className="text-sm text-gray-500 mt-2">
            Simple return process
          </p>
        </div>

        <div className="bg-gray-100 p-6 text-center rounded-lg">
          <FaTruck className="mx-auto text-3xl mb-3" />
          <h3 className="font-bold">Fast Delivery</h3>
          <p className="text-sm text-gray-500 mt-2">
            Delivery to your door
          </p>
        </div>
      </section>

      <section className="px-10 py-12">

        <h2 className="text-3xl font-bold mb-4">
            Best in the <br /> Categories
         </h2>

       <div className="flex gap-8 items-center">

        <div className="w-1/3 flex flex-col gap-2">

      <div className="bg-black text-white p-6rounded-lg">
        <h3 className="text-2xl  ">For Woman</h3>
        
      </div>

        <div className="p-6">
        <h3 className="text-2xl  ">For Man</h3>
        
      </div>

         <div className="p-6">
        <h3 className="text-2xl ">For Kid</h3>
       
      </div>

    </div>

    <div className="w-2/3 grid grid-cols-3 gap-4">

      <div>
        <img
          src="https://images.pexels.com/photos/6753683/pexels-photo-6753683.jpeg"
          className="w-full h-64 object-cover rounded-lg"
          alt="Men shoes"
        />
      </div>

      <div>
        <img
          src="https://images.pexels.com/photos/27204266/pexels-photo-27204266.jpeg"
          className="w-full h-64 object-cover rounded-lg"
          alt="Woman shoes"
        />
      </div>

      <div>
        <img
          src="https://images.pexels.com/photos/17931134/pexels-photo-17931134.jpeg"
          className="w-full h-64 object-cover rounded-lg"
          alt="Sport shoes"
        />
      </div>

    </div>

  </div>


</section>
      <section className="px-10 py-12">

        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">
            Featured Product <br /> Collection
          </h2>

          <div className="flex gap-3">
            <button className="border rounded-full p-3">←</button>
            <button className="bg-black text-white rounded-full p-3">→</button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-x-6 gap-y-10">

          <div>
            <div className="relative bg-gray-100 rounded-lg p-3">
              <img
                src="https://images.pexels.com/photos/1308324/pexels-photo-1308324.jpeg"
                className="w-full h-56 object-cover rounded-lg"
                alt="Black shoes"
              />
              <FaHeart className="absolute top-5 left-5 text-red-500 text-xl" />
            </div>
              <FaStar className="inline" />
            <h3 className="font-bold mt-3">product Name</h3>
            <p className="text-black font-bold">$45.00</p>
            <p className="text-black-500">
             
             
            </p>
          </div>

          <div>
            <div className="relative bg-gray-100 rounded-lg p-3">
              <img
                src="https://images.pexels.com/photos/1464625/pexels-photo-1464625.jpeg"
                className="w-full h-56 object-cover rounded-lg"
                alt="White shoes"
              />
              <FaHeart className="absolute top-5 right-5 text-balack-500 text-xl" />
            </div>
            <FaStar className="inline" />

            <h3 className="font-bold mt-3">Product Name</h3>
            <p className="text-black font-bold">$50.00</p>
            <p className="text-black-500">
              
              
            </p>
          </div>

          <div>
            <div className="relative bg-gray-100 rounded-lg p-3">
              <img
                src="https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg"
                className="w-full h-56 object-cover rounded-lg"
                alt="Blue shoes"
              />
              <FaHeart className="absolute top-5 right-5 text-black-500 text-xl" />
            </div>
              <FaStar className="inline" />
             
            <h3 className="font-bold mt-3">product Name</h3>
            <p className="text-black font-bold">$55.00</p>
            <p className="text-black-500">
            
             
             
            </p>
          </div>

          <div>
            <div className="relative bg-gray-100 rounded-lg p-3">
              <img
                src="https://images.pexels.com/photos/4987534/pexels-photo-4987534.jpeg"
                className="w-full h-56 object-cover rounded-lg"
                alt="Sports shoes"
              />
              <FaHeart className="absolute top-5 right-5 text-black-500 text-xl" />
            </div>
             <FaStar className="inline" />
              
            <h3 className="font-bold mt-3">product Name</h3>
            <p className="text-black font-bold">$60.00</p>
            <p className="text-black-500">
             
              
              
            </p>
          </div>

          <div>
            <div className="relative bg-gray-100 rounded-lg p-3">
              <img
                src="https://images.pexels.com/photos/23319140/pexels-photo-23319140.jpeg"
                className="w-full h-56 object-cover rounded-lg"
                alt="Classic shoes"
              />
              <FaHeart className="absolute top-5 right-5 text-black-500 text-xl" />
            </div>
            <h3 className="font-bold mt-3">product Name</h3>
            <p className="text-black font-bold">$40.00</p>
            <p className="text-black-500">
              <FaStar className="inline" />
              
            </p>
               </div>

            <div>
            <div className="relative bg-gray-100 rounded-lg p-3">
              <img
                src="https://images.pexels.com/photos/1456706/pexels-photo-1456706.jpeg"
                className="w-full h-56 object-cover rounded-lg"
                alt="Casual shoes"
              />
              <FaHeart className="absolute top-5 right-5 text-black-500 text-xl " />
            </div>
            <FaStar className="inline" />
            <h3 className="font-bold mt-3">product Name</h3>
            <p className="text-black font-bold">$48.00</p>
            <p className="text-black-500">
             
           
            
            </p>
          </div>

         </div>
 
          <div className="mt-12 flex items-center gap-8">

          <div className="w-1/3">
            <img
              src="https://images.pexels.com/photos/17775091/pexels-photo-17775091.jpeg"
              alt="Shoes collection"
              className="w-full h-56 object-cover rounded-lg"
            />

            <p className="mt-8">
              always be the person who support the community tha is the good
              <br />
              thing you do now it will affect in the positive way
            </p>

            <button className="text-white p-2 m-4 border rounded-lg bg-black">
              shop now
            </button>
          </div>

          <div className="w-2/3">
            <h2 className="font-bold text-4xl mb-20">
              Saving 50% <br />
              All online store
            </h2>



            <div className="W-1/3">
            <img 
            src="https://images.pexels.com/photos/10494357/pexels-photo-10494357.jpeg" 
            alt="shoes white"
               className="w-100 h-56 object-cover rounded-lg "/>
           
            
            </div>

       
             <button className="border rounded-full p-2 m-7">←</button>
            <button className="bg-black text-white rounded-full p-2">→</button>


          </div>

         </div>

         </section>

         <section className="px-10 py-16">
         <h2 className="text-3xl font-bold mb-8">
          Frequently Asked<br /> Questions
         </h2>

          <div className="space-y-4">
          <div className="bg-gray-100 p-5 rounded-lg flex justify-between">
            <p>What sizes are available?</p>
            <FaPlus />
          </div>

          <div className="bg-gray-100 p-5 rounded-lg flex justify-between">
            <p>Do you offer international shipping?</p>
            <FaPlus />
          </div>

          <div className="bg-gray-100 p-5 rounded-lg flex justify-between">
            <p>How long will delivery take?</p>
            <FaPlus />
          </div>

          <div className="bg-gray-100 p-5 rounded-lg flex justify-between">
            <p>What is your return policy?</p>
            <FaPlus />
          </div>
           </div>
      </section>

         <footer className="bg-black text-white px-10 py-12">
            <div className="grid grid-cols-4 gap-8">

          <div>
            <h2 className="text-2xl font-bold">SHOES.</h2>
            <p className="text-gray-400 mt-4">
              Step into style and comfort.
            </p>
          </div>

          <div>
            <h3 className="font-bold mb-4">Home</h3>
            <p className="text-gray-400">About Us</p>
            <p className="text-gray-400">Our Products</p>
            <p className="text-gray-400">Contact</p>
          </div>

          <div>
            <h3 className="font-bold mb-4">About</h3>
            <p className="text-gray-400">Our Story</p>
            <p className="text-gray-400">Services</p>
            <p className="text-gray-400">Help Center</p>
          </div>

          <div>
            <h3 className="font-bold mb-4">Shop By</h3>
            <p className="text-gray-400">Men Shoes</p>
            <p className="text-gray-400">Women Shoes</p>
            <p className="text-gray-400">Sports Shoes</p>
          </div>

        </div>

        <p className="text-center text-gray-500 mt-12">
          © 2026 Shoes Store. All rights reserved.
        </p>
      </footer>

    </div>
  );
}

export default App;

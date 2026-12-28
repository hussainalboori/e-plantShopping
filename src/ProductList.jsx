import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import './ProductList.css';

const plantsArray = [
  {
    category: 'Air Purifying Plants',
    plants: [
      {
        name: 'Snake Plant',
        image:
          'https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_1280.jpg',
        description:
          'Produces oxygen at night and improves indoor air quality with minimal care.',
        cost: '$15',
      },
      {
        name: 'Spider Plant',
        image:
          'https://cdn.pixabay.com/photo/2018/07/11/06/47/chlorophytum-3530413_1280.jpg',
        description:
          'Filters formaldehyde and xylene from the air while sprouting charming plantlets.',
        cost: '$12',
      },
      {
        name: 'Peace Lily',
        image:
          'https://cdn.pixabay.com/photo/2019/06/12/14/14/peace-lilies-4269365_1280.jpg',
        description:
          'Removes mold spores and purifies indoor spaces with elegant white blooms.',
        cost: '$18',
      },
      {
        name: 'Boston Fern',
        image:
          'https://cdn.pixabay.com/photo/2020/04/30/19/52/boston-fern-5114414_1280.jpg',
        description:
          'Adds lush humidity to any room and naturally filters indoor pollutants.',
        cost: '$20',
      },
      {
        name: 'Rubber Plant',
        image:
          'https://cdn.pixabay.com/photo/2020/02/15/11/49/flower-4850729_1280.jpg',
        description:
          'Bold glossy leaves make it a statement piece that removes indoor toxins.',
        cost: '$17',
      },
      {
        name: 'Aloe Vera',
        image:
          'https://cdn.pixabay.com/photo/2018/04/02/07/42/leaf-3283175_1280.jpg',
        description:
          'Purifies air and provides soothing natural gel right inside its fleshy leaves.',
        cost: '$14',
      },
    ],
  },
  {
    category: 'Aromatic Fragrant Plants',
    plants: [
      {
        name: 'Lavender',
        image:
          'https://images.unsplash.com/photo-1611909023032-2d6b3134ecba?q=80&w=1074&auto=format&fit=crop',
        description:
          'Calming floral scent known for promoting relaxation and restful sleep.',
        cost: '$20',
      },
      {
        name: 'Jasmine',
        image:
          'https://images.unsplash.com/photo-1592729645009-b96d1e63d14b?q=80&w=1170&auto=format&fit=crop',
        description:
          'Sweet-smelling blooms that fill your home with a gentle evening fragrance.',
        cost: '$18',
      },
      {
        name: 'Rosemary',
        image:
          'https://cdn.pixabay.com/photo/2019/10/11/07/12/rosemary-4541241_1280.jpg',
        description:
          'Invigorating woody aroma that doubles as a versatile culinary herb.',
        cost: '$15',
      },
      {
        name: 'Mint',
        image:
          'https://cdn.pixabay.com/photo/2016/01/07/18/16/mint-1126282_1280.jpg',
        description:
          'Refreshing, crisp fragrance perfect for teas, desserts, and brightening kitchens.',
        cost: '$12',
      },
      {
        name: 'Lemon Balm',
        image:
          'https://cdn.pixabay.com/photo/2019/09/16/07/41/balm-4480134_1280.jpg',
        description:
          'Bright citrus-scented leaves known to ease stress and attract pollinators.',
        cost: '$14',
      },
      {
        name: 'Hyacinth',
        image:
          'https://cdn.pixabay.com/photo/2019/04/07/20/20/hyacinth-4110726_1280.jpg',
        description:
          'Vibrant spring-like clusters carrying an unmistakable sweet perfume.',
        cost: '$22',
      },
    ],
  },
  {
    category: 'Insect Repellent Plants',
    plants: [
      {
        name: 'Oregano',
        image:
          'https://cdn.pixabay.com/photo/2015/05/30/21/20/oregano-790702_1280.jpg',
        description:
          'Contains natural compounds that deter insects while enriching your cooking.',
        cost: '$10',
      },
      {
        name: 'Marigold',
        image:
          'https://cdn.pixabay.com/photo/2022/02/22/05/45/marigold-7028063_1280.jpg',
        description:
          'Cheerful golden blooms that naturally repel mosquitoes and garden pests.',
        cost: '$8',
      },
      {
        name: 'Geraniums',
        image:
          'https://cdn.pixabay.com/photo/2012/04/26/21/51/flowerpot-43270_1280.jpg',
        description:
          'Colorful flowers with a scented foliage that keeps biting insects away.',
        cost: '$20',
      },
      {
        name: 'Basil',
        image:
          'https://cdn.pixabay.com/photo/2016/07/24/20/48/tulsi-1539181_1280.jpg',
        description:
          'Aromatic leaves that deter flies and mosquitoes while flavoring fresh meals.',
        cost: '$9',
      },
      {
        name: 'Catnip',
        image:
          'https://cdn.pixabay.com/photo/2015/07/02/21/55/cat-829681_1280.jpg',
        description:
          'A hardy herb that effectively repels mosquitoes and delights feline friends.',
        cost: '$13',
      },
      {
        name: 'Lemongrass',
        image:
          'https://cdn.pixabay.com/photo/2017/10/14/18/54/lemongrass-2851543_1280.jpg',
        description:
          'Rich in citronella oil to naturally ward off mosquitoes on sunny windowsills.',
        cost: '$16',
      },
    ],
  },
];

function ProductList({ onHomeClick }) {
  const [showCart, setShowCart] = useState(false);
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const isAddedToCart = (plantName) =>
    cartItems.some((item) => item.name === plantName);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  const handleHomeClick = (e) => {
    e.preventDefault();
    setShowCart(false);
    if (onHomeClick) {
      onHomeClick();
    }
  };

  const handlePlantsClick = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  const handleCartClick = (e) => {
    e.preventDefault();
    setShowCart(true);
  };

  const handleContinueShopping = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  return (
    <div className="product-page">
      <nav className="navbar">
        <a href="#home" className="navbar-brand" onClick={handleHomeClick}>
          <img
            src="https://cdn.pixabay.com/photo/2020/08/05/13/12/eco-5465432_1280.png"
            alt="Paradise Nursery logo"
            className="navbar-logo"
          />
          <div className="brand-text">
            <h3>Paradise Nursery</h3>
            <span>Where Green Meets Serenity</span>
          </div>
        </a>

        <div className="navbar-links">
          <a href="#home" className="nav-link" onClick={handleHomeClick}>
            Home
          </a>
          <a
            href="#plants"
            className={`nav-link ${!showCart ? 'active' : ''}`}
            onClick={handlePlantsClick}
          >
            Plants
          </a>
          <a
            href="#cart"
            className={`cart-link ${showCart ? 'active' : ''}`}
            onClick={handleCartClick}
            aria-label={`Shopping cart with ${totalItems} items`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 256 256"
              className="cart-icon"
              aria-hidden="true"
            >
              <rect width="256" height="256" fill="none" />
              <circle cx="80" cy="216" r="14" fill="currentColor" />
              <circle cx="184" cy="216" r="14" fill="currentColor" />
              <path
                d="M42.3,72H221.7l-26.4,92.4A15.9,15.9,0,0,1,179.9,176H84.1a15.9,15.9,0,0,1-15.4-11.6L32.5,37.8A8,8,0,0,0,24.8,32H8"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="16"
              />
            </svg>
            <span className="cart-quantity-count">{totalItems}</span>
          </a>
        </div>
      </nav>

      {!showCart ? (
        <main className="product-grid">
          {plantsArray.map((categoryGroup) => (
            <section
              key={categoryGroup.category}
              className="category-section"
            >
              <h2 className="category-heading">{categoryGroup.category}</h2>
              <div className="product-list">
                {categoryGroup.plants.map((plant) => {
                  const added = isAddedToCart(plant.name);
                  return (
                    <article className="product-card" key={plant.name}>
                      <div className="product-image-wrapper">
                        <img
                          className="product-image"
                          src={plant.image}
                          alt={plant.name}
                          loading="lazy"
                        />
                      </div>
                      <div className="product-info">
                        <h3 className="product-title">{plant.name}</h3>
                        <p className="product-cost">{plant.cost}</p>
                        <p className="product-description">
                          {plant.description}
                        </p>
                        <button
                          className={`product-button ${
                            added ? 'added-to-cart' : ''
                          }`}
                          onClick={() => handleAddToCart(plant)}
                          disabled={added}
                        >
                          {added ? 'Added to Cart' : 'Add to Cart'}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </main>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}

export default ProductList;

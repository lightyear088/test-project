import { useState, useEffect } from 'react'
import './App.css'
import NavBar from './Components/NavBar'
import Katalog from './Components/Katalog'
import Cabinet from './Components/Cabinet'
import Korzina from './Components/Korzina'
import Search from './Components/Search'

export type Clothes = {
  name: string
  price: number
  url: string
}

function App() {
  const [name, setName] = useState(() => {
    return localStorage.getItem("name") || "";
  });

  const [avatar, setAvatar] = useState(() => {
    return localStorage.getItem("avatar") || "/men.jpg";
  });

  const [page, setPage] = useState("Cabinet")
  const [thingsInBasket, setThingsInBasket] = useState<Clothes[]>([])

  // Загрузка товаров из data.json
  const [allClothes, setAllClothes] = useState<Clothes[]>([])

  useEffect(() => {
    fetch('/data.json')
      .then((response) => response.json())
      .then((data) => {
        setAllClothes(data)
        console.log("Товары загружены:", data)
      })
      .catch((error) => console.error("Ошибка загрузки:", error))
  }, [])

  const handle = (clothes: Clothes) => {
    if (!thingsInBasket.some(item => item.name === clothes.name)) {
      console.log("Добавлено в корзину")
      setThingsInBasket([...thingsInBasket, clothes])
    } else {
      console.log("Уже в корзине")
      console.log("Уже в корзине")
    }
  }


  const handlePageChangeSwitch = () => {
    switch (page) {
      case "Katalog":
        return <Katalog clothesList={allClothes} callback={handle} />
      case "Cabinet":
        return <Cabinet
          name={name}
          setName={setName}
          avatar={avatar}
          setAvatar={setAvatar}
        />
      case "Korzina":
        return <Korzina n={thingsInBasket} />
      case "Search":
        return <Search clothesList={allClothes} onAddToBasket={handle} />
      default:
        return <></>
    }
  }

  useEffect(() => {
    localStorage.setItem("name", name);
  }, [name]);

  useEffect(() => {
    localStorage.setItem("avatar", avatar);
  }, [avatar]);

  return (
    <div>
      <NavBar
        m={thingsInBasket.length}
        callback={setPage}
        name={name}
        avatar={avatar}
      />
      {handlePageChangeSwitch()}
    </div>
  )
}

export default App
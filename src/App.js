import { useEffect, useState } from 'react'

const App = () => {
  const [town, setTown] = useState('')
  const [button, setButton] = useState(false)
  const [list, setList] = useState([])

  const convertDate = (datum) => {
    let date = new Date(datum)
    return `${date.getDate()}.${
      date.getMonth() + 1 < 10 ? `0${date.getMonth() + 1}` : date.getMonth() + 1
    }.${date.getFullYear()}`
  }

  useEffect(() => {
    const getData = async () => {
      try {
        const listdata = await fetch(
          `https://api.openweathermap.org/geo/1.0/direct?q=${town}&limit=1&appid=2f87fe718cfb132df78e755f044ed563`
        ).then((result) => result.json())
        const { lat, lon } = listdata[0]
        await fetch(
          `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&lang=TR&appid=2f87fe718cfb132df78e755f044ed563`
        )
          .then((response) => response.json())
          .then((data) => setList(data.list))
      } catch (error) {
        console.log(error.message)
      }
    }
    if (button) {
      getData()
    }
  }, [button])

  return (
    <div className="flex-col mt-10">
      <div className="flex w-auto justify-center">
        <input
          className="w-md bg-transparent placeholder:text-slate-400 text-slate-700 text-sm border border-slate-200 rounded-md px-3 py-2 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 shadow-sm focus:shadow"
          placeholder="ŞEHİR GİRİNİZ"
          value={town}
          onChange={(e) => setTown(e.target.value)}
        />
        <button
          className="bg-black text-white font-bold py-2 px-4"
          onClick={() => setButton(true)}
        >
          GİT
        </button>
      </div>
      {list.length > 0 && (
        <div className="flex w-auto justify-center">
          <div className="flex-col w-auto justify-center align-middle">
            <h2 className="font-bold text-3xl">{town}</h2>
            {list.map((item, index) => {
              return (
                <div key={index}>
                  <div>{convertDate(item.dt_txt.split(' ')[0])}</div>
                  <div>{`${item.main.temp} C | F`}</div>
                  <div>{item.weather[0].description}</div>
                  <div>{`Hissedilen :${item.main.feels_like} | Nem :
                  ${item.main.grnd_level}`}</div>
                  <div>{item.dt_txt.split(' ')[1]}</div>
                  <div>
                    <img
                      src={`https://openweathermap.org/img/w/${item.weather[0].icon}.png`}
                      alt={item.weather[0].description}
                      width={100}
                      height={100}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
export default App

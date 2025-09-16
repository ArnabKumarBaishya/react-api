import React, { useState } from "react";

function App() {
  const [data, setData] = useState(null);
  const [title, setTitle] = useState("");

  const fetchAPI = async (apiName) => {
    setData(null);
    setTitle(apiName);

    try {
      let res, json;

      switch (apiName) {
        case "Joke":
          res = await fetch(
            "https://official-joke-api.appspot.com/random_joke"
          );
          json = await res.json();
          setData(json);
          break;

        case "Recipe":
          res = await fetch(
            "https://www.themealdb.com/api/json/v1/1/random.php"
          );
          json = await res.json();
          setData(json.meals[0]);
          break;

        case "Advice":
          res = await fetch("https://api.adviceslip.com/advice");
          json = await res.json();
          setData(json.slip);
          break;

        case "Space News":
          res = await fetch(
            "https://api.spaceflightnewsapi.net/v4/articles/?limit=12"
          );
          json = await res.json();
          setData(json.results); // array of articles
          break;

        case "Cat Fact":
          res = await fetch("https://catfact.ninja/fact");
          json = await res.json();
          setData(json);
          break;

        case "Dog":
          res = await fetch("https://dog.ceo/api/breeds/image/random");
          json = await res.json();
          setData(json);
          break;

        case "User":
          res = await fetch("https://randomuser.me/api/");
          json = await res.json();
          setData(json.results[0]);
          break;

        case "IP":
          res = await fetch("https://api.ipify.org?format=json");
          json = await res.json();
          setData(json);
          break;

        case "Dictionary":
          setData(null); // reset data
          break;

        case "Programming Joke":
          res = await fetch("https://v2.jokeapi.dev/joke/Programming");
          json = await res.json();
          setData(json);
          break;

        default:
          break;
      }
    } catch (error) {
      setData({ error: "Failed to fetch data" });
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">
        10 APIs in React 🚀
      </h1>

      {/* Buttons */}
      <div className="flex flex-wrap gap-3 justify-center mb-6">
        {[
          "Joke",
          "Recipe",
          "Advice",
          "Space News",
          "Cat Fact",
          "Dog",
          "User",
          "IP",
          "Dictionary",
          "Programming Joke",
        ].map((api) => (
          <button
            key={api}
            onClick={() => fetchAPI(api)}
            className="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
          >
            {api}
          </button>
        ))}
      </div>

      {/* Display Data */}
      <div className="p-6 bg-white rounded-xl shadow-md max-w-lg mx-auto">
        <h2 className="text-xl font-semibold mb-3">{title}</h2>
        {!data && (
          <p className="text-gray-500">Click a button to fetch data...</p>
        )}

        {title === "Joke" && data && (
          <p>
            {data.setup} <br />
            <strong>{data.punchline}</strong>
          </p>
        )}

        {title === "Recipe" && data && (
          <div>
            <h3 className="font-bold">{data.strMeal}</h3>
            <img
              src={data.strMealThumb}
              alt={data.strMeal}
              className="rounded-lg w-full my-2"
            />
            <p>
              <strong>Category:</strong> {data.strCategory}
            </p>
            <p>
              <strong>Area:</strong> {data.strArea}
            </p>
            <p className="mt-2 text-sm text-gray-600">
              {data.strInstructions.slice(0, 200)}...
            </p>
            <a
              href={data.strYoutube}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline"
            >
              Watch Recipe on YouTube
            </a>
          </div>
        )}

        {title === "Advice" && data && <p>{data.advice}</p>}

        {title === "Space News" && data && (
          <div className="space-y-4">
            {data.map((article) => (
              <div
                key={article.id}
                className="p-3 border rounded-lg shadow-sm bg-gray-50"
              >
                <h3 className="font-bold text-lg">{article.title}</h3>
                <p className="text-sm text-gray-600">{article.newsSite}</p>
                {article.image_url && (
                  <img
                    src={article.image_url}
                    alt={article.title}
                    className="rounded-lg my-2"
                  />
                )}
                <p className="text-gray-700 text-sm">
                  {article.summary?.slice(0, 150)}...
                </p>
                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline"
                >
                  Read more
                </a>
              </div>
            ))}
          </div>
        )}

        {title === "Cat Fact" && data && <p>{data.fact}</p>}

        {title === "Dog" && data && (
          <img src={data.message} alt="dog" className="rounded-lg w-full" />
        )}

        {title === "User" && data && (
          <div className="flex flex-col items-center">
            <img
              src={data.picture.medium}
              alt="user"
              className="rounded-full mb-2"
            />
            <p>
              {data.name.first} {data.name.last}
            </p>
            <p>{data.email}</p>
          </div>
        )}

        {title === "IP" && data && <p>Your IP: {data.ip}</p>}

        {title === "Dictionary" && (
          <div>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const word = e.target.word.value.trim();
                if (!word) return;

                try {
                  const res = await fetch(
                    `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
                  );
                  const json = await res.json();
                  setData(json[0]);
                } catch (err) {
                  setData({ error: "Word not found" });
                }
              }}
              className="flex gap-2 mb-4"
            >
              <input
                type="text"
                name="word"
                placeholder="Enter a word..."
                className="border p-2 rounded flex-1"
              />
              <button
                type="submit"
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
              >
                Search
              </button>
            </form>

            {data && !data.error && (
              <div>
                <h3 className="font-bold text-lg">{data.word}</h3>
                {data.meanings && data.meanings.length > 0 && (
                  <div className="mt-2">
                    <p className="italic">{data.meanings[0].partOfSpeech}</p>
                    <p>{data.meanings[0].definitions[0].definition}</p>
                  </div>
                )}
              </div>
            )}

            {data && data.error && <p className="text-red-500">{data.error}</p>}
          </div>
        )}

        {title === "Programming Joke" && data && (
          <div>
            {data.type === "single" ? (
              <p>{data.joke}</p>
            ) : (
              <p>
                {data.setup} <br />
                <strong>{data.delivery}</strong>
              </p>
            )}
          </div>
        )}

        {data?.error && <p className="text-red-500">{data.error}</p>}
      </div>
    </div>
  );
}

export default App;

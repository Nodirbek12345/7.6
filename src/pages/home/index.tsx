import { memo, useState } from "react";
import { useFetch } from "../../hooks/useFetch";

export interface IPhone {
  id: string;
  title: string;
  price: number;
  storage: number;
  ram: number;
  brand: string;
}

const Home = () => {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState<number>(0);
  const [storage, setStorage] = useState<number>(0);
  const [ram, setRam] = useState<number>(0);
  const [brand, setBrand] = useState("");

  const { data, loading, create, update, remove } = useFetch<IPhone>("phones");

  const [editingItem, setEditingItem] = useState<IPhone | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const phoneData = { title, price, storage, ram, brand };

    if (editingItem) {
      update(editingItem.id, phoneData);
      setEditingItem(null);
    } else {
      create(phoneData);
    }

    setTitle("");
    setPrice(0);
    setStorage(0);
    setRam(0);
    setBrand("");
  };

  const handleUpdate = (item: IPhone) => {
    setEditingItem(item);
    setTitle(item.title);
    setPrice(item.price);
    setStorage(item.storage);
    setRam(item.ram);
    setBrand(item.brand);
  };
  const handleDelete = (id: string) => {
    {
      remove(id);
    }
  };

  return (
    <div className="mx-auto mb-[100px]">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col w-[300px] m-auto h-[420px] rounded-4xl mt-10 gap-4 shadow-xl p-5 bg-gray-300"
      >
        <h2 className="text-center text-white font-semibold text-3xl">
          Create Phone
        </h2>
        <input
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="rounded-2xl bg-white p-2"
          type="text"
          placeholder="Title"
        />
        <input
          required
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
          className="rounded-2xl bg-white p-2"
          type="number"
          placeholder="Price"
        />
        <input
          required
          value={storage}
          onChange={(e) => setStorage(Number(e.target.value))}
          className="rounded-2xl bg-white p-2"
          type="number"
          placeholder="Storage"
        />
        <input
          required
          value={ram}
          onChange={(e) => setRam(Number(e.target.value))}
          className="rounded-2xl bg-white p-2"
          type="number"
          placeholder="RAM"
        />
        <input
          required
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          className="rounded-2xl bg-white p-2"
          type="text"
          placeholder="Brand"
        />
        <button className="rounded-2xl bg-white p-2">Create</button>
      </form>

      <h3 className="text-gray-600 text-center mt-10 text-5xl font-medium">
        Phones
      </h3>
      {loading && <p className="text-center">Loading...</p>}
      <div className="grid grid-cols-4 gap-7 px-7 mt-7">
        {data?.map((item) => (
          <div
            key={item.id}
            className="bg-gray-100 p-6 gap-2 flex flex-col rounded-2xl"
          >
            <p>Title: {item.title}</p>
            <p>Price: {item.price}</p>
            <p>Storage: {item.storage}</p>
            <p>Ram: {item.ram}</p>
            <p>Brand: {item.brand}</p>
            <button
              className="p-2 w-[100px] bg-yellow-300 rounded-2xl"
              onClick={() => handleUpdate(item)}
            >
              Update
            </button>
            <button
              className="p-2 w-[100px] bg-red-300 rounded-2xl"
              onClick={() => handleDelete(item.id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default memo(Home);

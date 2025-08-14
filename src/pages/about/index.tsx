import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { memo, useState, type FormEvent } from "react";
import { api2 } from "../../api";

// useQuery - get
// useMutation - post, put, delete

const About = () => {
  const [name, setName] = useState("");
  const [capital, setCapital] = useState("");
  const [population, setPopulation] = useState<number>(0);
  const [area, setArea] = useState<number>(0);
  const [editingItem, setEditingItem] = useState<any>(null);
  const queryClient = useQueryClient();

  const { data } = useQuery({
    queryKey: ["countries"],
    queryFn: () => api2.get("country").then((res) => res.data),
  });
  console.log(data);

  const createMutation = useMutation({
    mutationFn: (data: any) => api2.post("country", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["countries"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => api2.delete(`country/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["countries"] });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) =>
      api2.put(`country/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["countries"] });
    },
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    let country = {
      name,
      capital,
      population,
      area,
    };
    if (editingItem) {
      updateMutation.mutate(
        { id: editingItem.id, data: country },
        {
          onSuccess: () => {
            setName("");
            setCapital("");
            setPopulation(0);
            setArea(0);
            setEditingItem(null);
          },
        }
      );
    } else {
      createMutation.mutate(country, {
        onSuccess: () => {
          setName("");
          setCapital("");
          setPopulation(0);
          setArea(0);
        },
      });
    }
  };

  const handleUpdate = (item: any) => {
    setEditingItem(item);
    setName(item.name);
    setCapital(item.capital);
    setPopulation(item.population);
    setArea(item.area);
  };

  return (
    <div className="container mx-auto mb-[100px]">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col w-[300px] m-auto h-[370px] rounded-4xl mt-10 gap-4 shadow-xl p-5 bg-gray-300"
        action=""
      >
        <h2 className="text-center text-white font-semibold text-3xl">
          Create Country
        </h2>
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="rounded-2xl bg-white p-2"
          type="text"
        />
        <input
          required
          value={capital}
          onChange={(e) => setCapital(e.target.value)}
          className="rounded-2xl bg-white p-2"
          type="text"
        />
        <input
          required
          value={population}
          onChange={(e) => setPopulation(parseInt(e.target.value, 10))}
          className="rounded-2xl bg-white p-2"
          type="number"
        />
        <input
          required
          value={area}
          onChange={(e) => setArea(parseInt(e.target.value, 10))}
          className="rounded-2xl bg-white p-2"
          type="number"
        />
        <button className="rounded-2xl bg-white p-2">create</button>
      </form>

      <h3 className="text-gray-600 text-center mt-10 text-5xl font-medium">
        Countries
      </h3>
      <div className="grid grid-cols-4 gap-7 px-7 mt-7">
        {data?.map((item: any) => (
          <div
            key={item.id}
            className="bg-gray-100 p-6 gap-2 flex flex-col rounded-2xl"
          >
            <p>Country: {item.name}</p>
            <p>Capital: {item.capital}</p>
            <p>Population: {item.population}</p>
            <p>Area: {item.area}</p>
            <button
              className="p-2 w-[100px] bg-red-300 rounded-2xl"
              onClick={() => handleUpdate(item)}
            >
              update
            </button>

            <button
              className="p-2 w-[100px] bg-red-300 rounded-2xl"
              onClick={() => deleteMutation.mutate(item.id)}
            >
              delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default memo(About);

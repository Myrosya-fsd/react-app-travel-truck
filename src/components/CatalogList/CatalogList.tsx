import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import CatalogItem from "../CatalogItem/CatalogItem";
import VehicleFilters from "./VehicleFilters";
import type { VehicleFiltersProps } from "./VehicleFilters";
import Loader from "../Loader/Loader";
import styles from "./CatalogList.module.css";

export interface GalleryItem {
  thumb: string;
  [key: string]: any;
}

export interface Review {
  id: string | number;
  comment: string;
  rating: number;
}

export interface Truck {
  id: string | number;
  gallery: GalleryItem[];
  name: string;
  price: number;
  rating: number;
  location: string;
  description: string;
  reviews: Review[];
  transmission: string;
  engine: string;
  kitchen?: boolean;
  AC?: boolean;
  bathroom?: boolean;
  form?: string;
  [key: string]: any;
}

const CatalogList: React.FC = () => {
  const navigate = useNavigate();
  const [trucks, setTrucks] = useState<Truck[]>([]);
  const [allItems, setAllItems] = useState<Truck[]>([]);
  const [filteredItems, setFilteredItems] = useState<Truck[]>([]);
  const [visibleCount, setVisibleCount] = useState<number>(4);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadingMore, setLoadingMore] = useState<boolean>(false);
  const [city, setCity] = useState<string>("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setCity(e.target.value);

  const handleBlur = () => {
    if (city) {
      let normalizedCity = city.split(",")[0].trim();
      normalizedCity =
        normalizedCity.charAt(0).toUpperCase() + normalizedCity.slice(1);
      setCity(`${normalizedCity}, Ukraine`);
    }
  };

  const handleSearch: VehicleFiltersProps["onSearch"] = ({
    equipments = [],
    vehicleTypes = [],
  } = {}) => {
    const searchCity = city.split(",")[0].trim().toLowerCase();

    const nextFiltered = allItems.filter((item) => {
      const cityFromApi = item.location.split(",")[1]?.trim().toLowerCase();
      const matchesCity =
        searchCity === "" ? true : cityFromApi?.includes(searchCity);
      const matchesEquipment = equipments.every((eq) =>
        eq === "automatic"
          ? item.transmission === "automatic"
          : item[eq] === true
      );
      const matchesType =
        vehicleTypes.length === 0
          ? true
          : vehicleTypes.includes(item.form || "");

      return matchesCity && matchesEquipment && matchesType;
    });

    setFilteredItems(nextFiltered);
    setTrucks(nextFiltered.slice(0, 4));
    setVisibleCount(4);
  };

  const handleLoadMore = () => {
    setLoadingMore(true);
    setTimeout(() => {
      const newCount = visibleCount + 4;
      setTrucks(filteredItems.slice(0, newCount));
      setVisibleCount(newCount);
      setLoadingMore(false);
    }, 500);
  };

  useEffect(() => {
    setLoading(true);
    axios
      .get("https://66b1f8e71ca8ad33d4f5f63e.mockapi.io/campers")
      .then((res) => {
        const items: Truck[] = Array.isArray(res.data.items)
          ? res.data.items
          : res.data;
        setAllItems(items);
        setFilteredItems(items);
        setTrucks(items.slice(0, 4));
      })
      .catch((err) => console.error("Error fetching data:", err))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!loading && trucks.length === 0) {
      navigate("/not-found");
    }
  }, [loading, trucks, navigate]);

  if (loading) return <Loader />;

  return (
    <div className={styles.catalogLoad}>
      <div className={styles.catalogList}>
        <div className={styles.trucksSort}>
          <div className={styles.locationBlock}>
            <label className={styles.location}>Location</label>
            <div className={styles.inputWrapper}>
              <input
                className={styles.input}
                type="text"
                placeholder="City, Ukraine"
                value={city}
                onChange={handleChange}
                onBlur={handleBlur}
              />
            </div>
          </div>

          <VehicleFilters onSearch={handleSearch} />
        </div>
        <div className={styles.trucksBlocs}>
          <ul className={styles.trucksGrid}>
            {trucks.map((truck) => (
              <li key={truck.id}>
                <CatalogItem data={truck} />
              </li>
            ))}
          </ul>

          {loadingMore && <Loader />}

          {!loadingMore && visibleCount < filteredItems.length && (
            <div className={styles.loadMoreRow}>
              <button className={styles.btnLoad} onClick={handleLoadMore}>
                Load more
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CatalogList;

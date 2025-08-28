import React from "react";
import { useOutletContext } from "react-router-dom";
import Icon from "../Icon/Icon";
import styles from "./Features.module.css";

interface Truck {
  form: string;
  length: string;
  width: string;
  height: string;
  tank: string;
  consumption: string;
  transmission: string;
  AC?: boolean;
  kitchen?: boolean;
  radio?: boolean;
  TV?: boolean;
  refrigerator?: boolean;
  microwave?: boolean;
  gas?: boolean;
  water?: boolean;
  bathroom?: boolean;
  [key: string]: any;
}

interface OutletContext {
  truck: Truck;
}

interface FeatureItem {
  key: string;
  value: boolean | string | undefined;
  label: string;
  icon: string;
  iconType: "fill" | "stroke";
}

const Features: React.FC = () => {
  const { truck } = useOutletContext<OutletContext>();

  const {
    form,
    length,
    width,
    height,
    tank,
    consumption,
    transmission,
    AC,
    kitchen,
    radio,
    TV,
    refrigerator,
    microwave,
    gas,
    water,
    bathroom,
  } = truck;

  const featuresList: FeatureItem[] = [
    {
      key: "transmission",
      value: transmission === "automatic",
      label: "Automatic",
      icon: "icon-diagram",
      iconType: "fill",
    },
    { key: "AC", value: AC, label: "AC", icon: "icon-wind", iconType: "fill" },
    {
      key: "kitchen",
      value: kitchen,
      label: "Kitchen",
      icon: "icon-cup-hot",
      iconType: "fill",
    },
    {
      key: "radio",
      value: radio,
      label: "Radio",
      icon: "icon-Vector",
      iconType: "fill",
    },
    { key: "TV", value: TV, label: "TV", icon: "icon-tv", iconType: "fill" },
    {
      key: "bathroom",
      value: bathroom,
      label: "Bathroom",
      icon: "icon-shower",
      iconType: "fill",
    },
    {
      key: "refrigerator",
      value: refrigerator,
      label: "Refrigerator",
      icon: "icon-fridge",
      iconType: "fill",
    },
    {
      key: "microwave",
      value: microwave,
      label: "Microwave",
      icon: "icon-microwave",
      iconType: "stroke",
    },
    {
      key: "gas",
      value: gas,
      label: "Gas",
      icon: "icon-stove",
      iconType: "stroke",
    },
    {
      key: "water",
      value: water,
      label: "Water",
      icon: "icon-water",
      iconType: "stroke",
    },
  ];

  return (
    <div className={styles.features}>
      <ul className={styles.catalogItem__feature}>
        {featuresList
          .filter((item) => item.value)
          .map((item) => (
            <li key={item.key} className={styles.iconText}>
              <Icon
                iconName={item.icon}
                width={20}
                height={20}
                iconType={item.iconType}
              />
              {item.label}
            </li>
          ))}
      </ul>

      <div>
        <h3 className={styles.featuresTitle}>Vehicle details</h3>
        <hr className={styles.typeDivider} />
        <ul className={styles.featuresList}>
          {[
            { label: "Form", value: form },
            { label: "Length", value: length },
            { label: "Width", value: width },
            { label: "Height", value: height },
            { label: "Tank", value: tank },
            { label: "Consumption", value: consumption },
          ].map((item) => (
            <li key={item.label} className={styles.featuresItem}>
              <p className={styles.featuresItemText}>{item.label}</p>
              <p className={styles.featuresItemText}>{item.value}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Features;

import React from "react";
import sprite from "../../../public/img/sprite.svg";
import styles from "./Icon.module.css";

export type IconProps = {
  iconName: string,
  width?: number,
  height?: number,
  className?: string,
  ariaLabel?: string,
  role?: string,
  onClick?: () => void,
  isActive?: boolean,
  iconType?: "fill" | "stroke",
};

const Icon: React.FC<IconProps> = React.memo(
  ({
    iconName,
    width = 24,
    height = 24,
    className = "",
    ariaLabel = "",
    role = "img",
    onClick,
    isActive = false,
    iconType = "fill",
  }) => {
    const handleClick = () => {
      if (onClick) onClick();
    };

    return (
      <svg
        className={`
          ${className ? styles[className] : ""} 
          ${isActive ? styles.isActive : ""} 
          ${iconType === "stroke" ? styles.stroke : styles.fill}
        `}
        width={width}
        height={height}
        role={role}
        aria-label={ariaLabel || iconName}
        onClick={handleClick}
      >
        <use
          xlinkHref={`${sprite}#${iconName}`}
          href={`${sprite}#${iconName}`}
        />
      </svg>
    );
  }
);

Icon.displayName = "Icon";
export default Icon;

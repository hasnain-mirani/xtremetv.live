import React from "react";

const Section: React.FC<React.PropsWithChildren<{ className?: string }>> = ({
  className = "",
  children,
}) => <section className={`max-w-5xl mx-auto p-6 ${className}`}>{children}</section>;

export default Section;

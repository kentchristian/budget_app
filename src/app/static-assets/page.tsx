import React from "react";

const page = () => {
  const format = `
        import Image from 'next/image';

        export const metadata = {
        title: "Home Page",
        description: "Welcome to my app!"
        };

        export default function Home() {
        return <Image src="/logo.png" alt="Logo" width={100} height={100} />;
        }
    `;
  return (
    <div>
      <p>{format}</p>
    </div>
  );
};

export default page;

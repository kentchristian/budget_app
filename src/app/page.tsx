"use client";

import FloatingButton from "@/components/FloatingButton";
import BasicModal from "@/components/Modal";
import Text from "@/components/Text";
import React, { useState } from "react";

type Table = {
  id: number;
  account: string;
  amount: number;
};

const page = () => {
  const [expenses, setExpenses] = useState<number>(0);
  const [income, setIncome] = useState<number>(0);

  const [total, setTotal] = useState<number>(0);

  const headers = [
    { title: "Income", state: income },
    { title: "Expenses", state: expenses },
  ];

  const commonClassName = "flex items-center justify-center px-50";

  const [table, setTable] = useState<Table[]>([
    { id: 0, account: "Cash", amount: 0 },
    { id: 1, account: "Cash", amount: 0 },
  ]);

  const [openModal, setOpenModal] = useState<boolean>(false);
  return (
    <>
      <div className={`${commonClassName} overflow-auto`}>
        {headers.map((item, index) => (
          <div className="flex flex-col flex-1" key={index}>
            <Text text={item.title} align={"center"} sx={{ fontSize: 50 }} />
            <Text
              text={`$ ${String(item.state)}`}
              align={"center"}
              sx={{ fontSize: 50 }}
            />
          </div>
        ))}
      </div>
      <div className={`${commonClassName} flex-col mt-10`}>
        <Text text={"Total Money Left"} sx={{ fontSize: 70 }} />
        <Text text={`$ ${String(total)}`} sx={{ fontSize: 70 }} />
      </div>

      <div className="px-50 mt-5 flex-col">
        <div>
          <Text text={"Account"} sx={{ fontSize: 50 }} />
        </div>
        {/* Table */}
        {table.map((item, index) => (
          <div key={`${item.id} top-key`}>
            <div
              key={index}
              className="flex flex-row items-center justify-between"
            >
              <Text text={item.account} sx={{ fontSize: 50 }} />
              <Text text={`$ ${item.amount}.00`} sx={{ fontSize: 50 }} />
            </div>
            <hr
              key={`${item.id} + line-breaker `}
              className="border-t border-gray-300"
            />
          </div>
        ))}
      </div>

      {openModal && <BasicModal open={openModal} setOpen={setOpenModal} />}
      <div
        className="fixed bottom-10 right-10 z-50"
        onClick={() => setOpenModal(true)}
      >
        <FloatingButton />
      </div>
    </>
  );
};

export default page;

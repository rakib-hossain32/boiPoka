import { toast, ToastContainer } from "react-toastify";

const getStoredBook = () => {
  const storedBookStr = localStorage.getItem("readList");

  if (storedBookStr) {
    const storedReadData = JSON.parse(storedBookStr);
    return storedReadData;
  } else {
    return [];
  }
};

const addToLocalStored = (id) => {
  const storedReadData = getStoredBook();

  if (storedReadData.includes(id)) {
    toast.error("id already exist");
  } else {
    storedReadData.push(id);

    const data = JSON.stringify(storedReadData);

    localStorage.setItem("readList", data);
    // localStorage.setItem('readList', id)
  }
};

export { addToLocalStored, getStoredBook };

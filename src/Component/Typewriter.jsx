import React, { useState, useEffect } from "react";

const Typewriter = ({
  words = [],
  typeSpeed = 90,
  deleteSpeed = 45,
  delayBetween = 1400,
}) => {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!words.length) return;
    if (!deleting && subIndex === words[index].length) {
      const timeout = setTimeout(() => setDeleting(true), delayBetween);
      return () => clearTimeout(timeout);
    }
    if (deleting && subIndex === 0) {
      setDeleting(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }
    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (deleting ? -1 : 1));
    }, deleting ? deleteSpeed : typeSpeed);
    return () => clearTimeout(timeout);
  }, [subIndex, deleting, index, words, typeSpeed, deleteSpeed, delayBetween]);

  return <span>{words[index].substring(0, subIndex)}</span>;
};

export default Typewriter;
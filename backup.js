try {
  const data = localStorage.getItem("airprint.flights.v1");
  if (data && data !== "[]") {
    document.querySelector("section").hidden = false;
    document.querySelector("button").onclick = () => {
      const link = document.createElement("a");
      link.download = "saved-flights.json";
      link.href = URL.createObjectURL(new Blob([data], {type:"application/json"}));
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 60000);
    };
  }
} catch {
  // Storage is unavailable in some private browsing modes.
}

export const sendRequest = async (payload: any) => {
  const res = await fetch("/api/proxy", {
    method: "POST",
    body: JSON.stringify(payload),
  });

  return res.json();
};
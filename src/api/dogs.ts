export interface DogApiResponse {
  message: string[]; //image urls
  status: "success" | "error";
}

export async function getRandomDogImages(count = 4): Promise<string[]> {
  const url = `https://dog.ceo/api/breeds/image/random/${count}`;
  try {
    const response = await fetch(url);
    console.log(response);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status} ${response.statusText}`);
    }
    const data = (await response.json()) as DogApiResponse;
    console.log(data);
    if (data.status !== "success") {
      throw new Error("Dog API returned a non-success status");
    }

    return data.message;
  } catch (err) {
    const message = err instanceof Error ? err.message : "unknown error fetching dog images";
    console.error("[Dog API] Error:", message);
    throw err;
  }
}

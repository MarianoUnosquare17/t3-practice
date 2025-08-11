import Link from "next/link";

const mockUrls = [
  "https://0s0f9txsp9.ufs.sh/f/ihhYf0L8t2ENV3Gdd4ZpHt87w42ZFcLvDabAGeSJEomjYfVl",
  "https://0s0f9txsp9.ufs.sh/f/ihhYf0L8t2ENbmDYQdl7O9aly3TeLnGvopS6It4urDhZHxs5",
  "https://0s0f9txsp9.ufs.sh/f/ihhYf0L8t2ENbcGN8dl7O9aly3TeLnGvopS6It4urDhZHxs5",
  "https://0s0f9txsp9.ufs.sh/f/ihhYf0L8t2ENocsPeMS5nDV3XdwJBsu467fAOmZIxvF8zPiS",
  "https://0s0f9txsp9.ufs.sh/f/ihhYf0L8t2ENSDd8qHCm98TacROsDVJCY5viMwfNtxQZHBWu",
];

const mockImages = mockUrls.map((url, index) => ({
  id: index + 1,
  url,
}));

export default function Home() {
  return (
    <main>
      <div className="flex flex-wrap gap-4">
        {[...mockImages, ...mockImages, ...mockImages].map((image) => {
          return (
            <div key={image.id} className="w-48">
              <img src={image.url} alt="image"></img>
            </div>
          );
        })}
      </div>
    </main>
  );
}

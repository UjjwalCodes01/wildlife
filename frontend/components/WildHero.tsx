import ScrollExpandMedia from "./blocks/scroll-expansion-hero";

export default function WildHero() {
  return (
    <ScrollExpandMedia
      mediaType="video"
      mediaSrc="https://cdn.pixabay.com/video/2015/09/24/856-140656608_large.mp4" 
      posterSrc="https://images.unsplash.com/photo-1549366021-9f761d450615?q=80&w=1920&auto=format&fit=crop"
      bgImageSrc="https://images.unsplash.com/photo-1549366021-9f761d450615?q=80&w=1920&auto=format&fit=crop"
      title="SID IN THE WILD"
      date="EST. 2004"
      scrollToExpand="SCROLL TO EXPLORE"
      textBlend={true}
    >
      <div className="flex flex-col items-center justify-center max-w-4xl mx-auto mt-20 text-center gap-8">
        <h2 className="text-3xl md:text-5xl font-heading text-cream">
          The man who knows the Terai better than anyone.
        </h2>
        <p className="text-lg md:text-xl text-cream/80 max-w-2xl font-sans">
          A wildlife photographer, author, and Terai-region specialist based in Lucknow, India.
          With over 20 years in the field and 10,000+ international publications, 
          Sid brings the wild closer to you.
        </p>
      </div>
    </ScrollExpandMedia>
  );
}

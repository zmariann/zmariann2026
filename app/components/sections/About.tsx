import Image from "next/image";
import { Heading } from "../ui/typography/Heading";
import { Text } from "../ui/typography/Text";
import { TextList } from "../ui/TextList";

export function About() {
  return (
    <section className="flex flex-col items-center">
      <div className="md:grid md:grid-cols-2 md:gap-20 flex flex-col gap-10">
        <div className="flex justify-center items-center">
          <div className="sm:max-w-xl md:max-w-full">
            <TextList>
              <Text>
                A vállalkozásodnak készítek vizuális&nbsp;tartalmakat.
              </Text>
              <Text>
                Néhány év tapasztalatával a hátam mögött nagyrészt
                rendezvényeket fotózom, hosszú és rövid videókat veszek fel
                és&nbsp;vágok meg mindenféle témában.
              </Text>
              <Text>
                A vizuális tartalmaim meglévő arculatodhozhoz illeszkednek,
                landing oldaladat egészítik ki, közösségi média felületeid
                kommunikációját&nbsp;támogatjá.
              </Text>
              <Text>
                Úgy gondolom, hogy a látvány egésze, a vizuális elemek, a projekted tartalma és a
                felhasználás módja, célja összhangban kell&nbsp;legyen, ezért erre törekszem.
              </Text>
            </TextList>
          </div>
        </div>
        <Image
          src="/imgs/landing/landing-04.jpg"
          alt="portrait"
          width={720}
          height={1080}
          priority
          className="h-auto w-full"
        />
      </div>
    </section>
  );
}

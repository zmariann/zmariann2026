import { TextList } from "../ui/TextList";
import { Heading } from "../ui/typography/Heading";
import { Text } from "../ui/typography/Text";

export function Intro() {
  return (
    <section className="flex flex-col">
      <div className="sm:min-h-screen flex sm:items-center justify-center flex-col">
        {" "}
        <Heading level={1} color="carrot" className="text-center">
          Úgy tűnik éppen fotóst vagy videóst&nbsp;keresel.
        </Heading>
        <TextList className="sm:text-center">
          <Text>
            Ez a portfólió a számodra érdekes projektjeimet, munkáimat mutatja&nbsp;be.
          </Text>
          <Text>
            Egy olyan hely ez, ahol megtalálható minden egyhelyen. Ennyi a&nbsp;szerepe.
          </Text>
        </TextList>
      </div>
    </section>
  );
}

import { TextList } from "../ui/TextList";
import { Heading } from "../ui/typography/Heading";
import { Text } from "../ui/typography/Text";

export function Intro() {
  return (
    <section className="flex flex-col">
      <div className="sm:min-h-screen flex sm:items-center justify-center flex-col">
        {" "}
        <div className="flex flex-col items-center">
          {" "}
          <Heading level={1} color="carrot">
            Úgy tűnik éppen fotóst <br></br> vagy videóst&nbsp;keresel.
          </Heading>
        </div>
        <div>
          {" "}
          <TextList className="md:text-left text-center mt-6">
            <Text>
              Ez a portfólió a számodra érdekes projektjeimet, munkáimat
              mutatja&nbsp;be.
            </Text>
            <Text>Itt megtalálható minden&nbsp;egyhelyen.</Text>
          </TextList>
        </div>
      </div>
    </section>
  );
}

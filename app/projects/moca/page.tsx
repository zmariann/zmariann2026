import { Container } from "@/app/components/layout/Container";
import { Section } from "@/app/components/layout/Section";
import { ExternalLink } from "@/app/components/ui/navigation/ExternalLink";
import { ProjectHeader } from "@/app/components/ui/ProjectHeader";
import { Text } from "@/app/components/ui/typography/Text";

export default function Moca() {
  return (
    <section>
      <Section>
        <Container>
          <div className="flex min-h-screen flex-col gap-10 sm:flex-row sm:items-start">
            {/* Szöveg */}
            <div className="w-full sm:w-1/2">
              <ProjectHeader
                title="Vihar előtt. Tajvan múlt és jövő&nbsp;határán"
                client="Ludwig Múzeum"
                category="Rövid formátumú videók"
                website="https://www.ludwigmuseum.hu/kiallitas/vihar-elott-tajvan-mult-es-jovo-hataran"
              />

              <div className="flex flex-col gap-2 mt-8">
                <Text>
                  A videókat a nevekre kattintva a MOCA Taipei Instagram
                  oldalán&nbsp;találod:
                </Text>
              </div>

              <div className="flex flex-col gap-3 mt-8 sm:items-start items-center">
                <div className="flex flex-col gap-5">
                  {" "}
                  <ExternalLink href="https://www.instagram.com/mocataipei/reel/DTu8CrLCZWV/">
                    Lee Mingwei
                  </ExternalLink>
                  <ExternalLink href="https://www.instagram.com/mocataipei/reel/DT1ixWXiSzK/">
                    Yuma • Taru
                  </ExternalLink>
                  <ExternalLink href="https://www.instagram.com/mocataipei/reel/DUqKUDYk3cN/">
                    Chen Ching-Yuan
                  </ExternalLink>
                  <ExternalLink href="https://www.instagram.com/mocataipei/reel/DU0da-QE_Am/">
                    Chen Chun-Yu
                  </ExternalLink>
                  <ExternalLink href="https://www.instagram.com/mocataipei/reel/DTiEC8kCVv6/">
                    Hu Yung-Fen
                  </ExternalLink>
                  <ExternalLink href="https://www.instagram.com/mocataipei/reel/DVONZPzk_Ff/">
                    Simple Noodle Art
                  </ExternalLink>
                  <ExternalLink href="https://www.instagram.com/mocataipei/reel/DV_JCseAhK2/">
                    Liu Yu
                  </ExternalLink>
                  <ExternalLink href="https://www.instagram.com/mocataipei/reel/DWERB_nAk9c/">
                    Cheng Hsien-Yu
                  </ExternalLink>
                </div>
              </div>
            </div>

            {/* Videó */}
            <div className="w-full sm:w-2/3 flex justify-end">
              <video
                className="w-full h-auto sm:w-auto sm:max-h-[80vh] sm:max-w-full object-contain"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-hidden="true"
              >
                <source
                  src="/videos/01-lee-mingwei-small.mp4"
                  type="video/mp4"
                />
              </video>
            </div>
          </div>
        </Container>
      </Section>
    </section>
  );
}

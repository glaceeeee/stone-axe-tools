'use client';

import React, { useState } from "react";
import GraphicCanvas from "./graphic-canvas";
import styles from "./styles.module.css"

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const thumbnailOptions = [
  {
    fileName: `${basePath}/thumbnails/hBP03-006_Inugami-Korone.png`,
    optionText: "Korone",
  },
  {
    fileName: `${basePath}/thumbnails/hBP06-001_Raora-Panthera.png`,
    optionText: "Raora",
  },
  {
    fileName: `${basePath}/thumbnails/hBP06-003_Kazama-Iroha.png`,
    optionText: "Iroha",
  },
  {
    fileName: `${basePath}/thumbnails/hBP06-004_Nakiri-Ayame.png`,
    optionText: "Ayame",
  },
  {
    fileName: `${basePath}/thumbnails/hEB01-001_Tokino-Sora.png`,
    optionText: "Summer Sora",
  },
  {
    fileName: `${basePath}/thumbnails/hEB01-002_Houshou-Marine.png`,
    optionText: "Summer Marine",
  },
  {
    fileName: `${basePath}/thumbnails/hEB01-003_Hakui-Koyori.png`,
    optionText: "Summer Koyori",
  },
  {
    fileName: `${basePath}/thumbnails/GigiCece.png`,
    optionText: "Autofister",
  },
  {
    fileName: `${basePath}/thumbnails/GigiChloe.png`,
    optionText: "Gigi Chloe",
  },
  {
    fileName: `${basePath}/thumbnails/hBP01-006_Takanashi-Kiara.png`,
    optionText: "Kiara",
  },
  {
    fileName: `${basePath}/thumbnails/hBP02-004_Sakamata-Chloe.png`,
    optionText: "Chloe",
  },
  {
    fileName: `${basePath}/thumbnails/hBP04-001_Hakui-Koyori.png`,
    optionText: "White Koyori",
  },
  {
    fileName: `${basePath}/thumbnails/hBP04-002_Juufuutei-Raden_OUR.png`,
    optionText: "Raden OUR",
  },
  {
    fileName: `${basePath}/thumbnails/hSD12-001_Shiori-Novella.png`,
    optionText: "Shiori",
  },
  {
    fileName: `${basePath}/thumbnails/hSD13-002_Gigi-Murin.png`,
    optionText: "Gigi",
  },
  {
    fileName: `${basePath}/thumbnails/KoyoriIroha.png`,
    optionText: "White Koyori Iroha",
  },
  {
    fileName: `${basePath}/thumbnails/BibooShiori.png`,
    optionText: "BibooShiori",
  },
  {
    fileName: `${basePath}/thumbnails/ShioriBiboo.png`,
    optionText: "ShioriBiboo",
  },
  {
    fileName: `${basePath}/thumbnails/SoraKiara.png`,
    optionText: "Sora Kiara",
  },
  {
    fileName: `${basePath}/thumbnails/hBP01-007_Hoshimachi-Suisei.png`,
    optionText: "Suisei",
  },
  {
    fileName: `${basePath}/thumbnails/hBP02-007_Mori-Calliope.png`,
    optionText: "Mori Calliope",
  },
  {
    fileName: `${basePath}/thumbnails/hBP06_Roboco.png`,
    optionText: "Roboco",
  },
  {
    fileName: `${basePath}/thumbnails/hBP06-002_Isaki-Riona.png`,
    optionText: "Riona",
  },
  {
    fileName: `${basePath}/thumbnails/hSD06-001_Kazama-Iroha.png`,
    optionText: "Starter Iroha",
  },
  {
    fileName: `${basePath}/thumbnails/hSD10-Rindo-Chihaya.png`,
    optionText: "Chihaya",
  },
  {
    fileName: `${basePath}/thumbnails/hBP06-008_Natsuiro-Matsuri.png`,
    optionText: "Matsuri",
  },
  {
    fileName: `${basePath}/thumbnails/RionaChihaya.png`,
    optionText: "Riona Chihaya",
  },
  {
    fileName: `${basePath}/thumbnails/GigiMarine.png`,
    optionText: "Gigi Marine",
  },
  {
    fileName: `${basePath}/thumbnails/hBP02-003_Houshou-Marine.png`,
    optionText: "Red Marine",
  },
  {
    fileName: `${basePath}/thumbnails/hBP07-001_Tsunomaki-Watame.png`,
    optionText: "White Watame",
  },
  {
    fileName: `${basePath}/thumbnails/hBP07-002_VestiaZeta.png`,
    optionText: "Zeta",
  },
  {
    fileName: `${basePath}/thumbnails/hBP07-003_Ookami-Mio.png`,
    optionText: "Mio",
  },
  {
    fileName: `${basePath}/thumbnails/hBP07-004_Akai-Haato.png`,
    optionText: "Haachama",
  },
  {
    fileName: `${basePath}/thumbnails/hBP07-005_Ouro-Kronii.png`,
    optionText: "Kronii",
  },
  {
    fileName: `${basePath}/thumbnails/hBP07-006_Azki.png`,
    optionText: "Purple Azki",
  },
  {
    fileName: `${basePath}/thumbnails/hBP07-007_Momosuzu-Nene.png`,
    optionText: "Nene",
  },
  {
    fileName: `${basePath}/thumbnails/hSD13-001_Elizabeth-Rose-Bloodflame.png`,
    optionText: "Elizabeth Rose Bloodflame",
  },
  {
    fileName: `${basePath}/thumbnails/LizMarine.png`,
    optionText: "Liz Marine",
  },
  {
    fileName: `${basePath}/thumbnails/hSD14-001_Shirakami-Fubuki.png`,
    optionText: "Live Start Fubuki",
  },
  {
    fileName: `${basePath}/thumbnails/hSD15-001_Juufuutei-Raden.png`,
    optionText: "Live Start Raden",
  },
  {
    fileName: `${basePath}/thumbnails/hSD16-001_Sakura-Miko.png`,
    optionText: "Live Start Miko",
  },
  {
    fileName: `${basePath}/thumbnails/hSD17-001_Hoshimachi-Suisei.png`,
    optionText: "Live Start Suisei",
  },
  {
    fileName: `${basePath}/thumbnails/hSD18-001_Mori-Calliope.png`,
    optionText: "Live Start Calli",
  },
  {
    fileName: `${basePath}/thumbnails/hSD19-001_Oozora-Subaru.png`,
    optionText: "Live Start Subaru",
  },
  {
    fileName: `${basePath}/thumbnails/hBP04-007_Anya-Melfissa.png`,
    optionText: "Anya",
  },
  {
    fileName: `${basePath}/thumbnails/hBP06-005_Hakos-Baelz.png`,
    optionText: "Bae",
  },
  {
    fileName: `${basePath}/thumbnails/BaeLizMioOshi2.png`,
    optionText: "Bae Liz with Mio oshi",
  }
].sort((a, b) => {
  if (a.optionText > b.optionText) {
    return 1;
  }
  if (a.optionText < b.optionText) {
    return -1;
  }
  return 0;
});

function ThumbnailOptions() {
  const options = thumbnailOptions.map((
          { fileName, optionText }: { fileName: string; optionText: string }) => 
            <option key={optionText} value={fileName}>{optionText}</option>
        );
  return (
    <>
      <option key="0" value="">-- Please select an option--</option>
      {options}
    </>
  );
}



export default function GraphicGenerator() {
  const [backgroundFile, setBackgroundFile] = useState<File | undefined>(undefined);
  const [slotBordersFile, setSlotBordersFile] = useState<File | undefined>(undefined);
  const [ranksFile, setRanksFile] = useState<File | undefined>(undefined);
  const [title, setTitle] = useState("");
  const [topRightText, setTopRightText] = useState("");
  const [bottomLeftText, setBottomLeftText] = useState("");
  const [rankToParticipantName, setRankToParticipantName] = useState(new Map<number, string>());
  const [rankToThumbnailSrc, setRankToThumbnailSrc] = useState(new Map<number, string>());

  const handleBackgroundFileChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setBackgroundFile(e.target.files?.[0]);
  };
  const handleSlotBordersFileChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setSlotBordersFile(e.target.files?.[0]);
  };
  const handleRanksFileChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setRanksFile(e.target.files?.[0]);
  };
  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setTitle(e.target.value);
  };
  const handleTopRightTextChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setTopRightText(e.target.value);
  };
  const handleBottomLeftTextChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setBottomLeftText(e.target.value);
  };

  // TODO: default to empty string?
  // TODO: fix scenario where value of participant name changes back to empty string (e.g. need to delete entry)
  function participantNameChangeHandler(rank: number) {
    return (e: React.ChangeEvent<HTMLInputElement>): void => {
      setRankToParticipantName(new Map(rankToParticipantName).set(rank, e.target.value));
    };
  }

  // TODO: default to empty string?
  // TODO: fix scenario where value of thumbnail src changes back to empty string (e.g. need to delete entry)
  function thumbnailSrcChangeHandler(rank: number) {
    return (e: React.ChangeEvent<HTMLSelectElement>): void => {
      setRankToThumbnailSrc(new Map(rankToThumbnailSrc).set(rank, e.target.value));
    };
  }

  return (
    <div className={styles.generatorContainer}>
      <div className={styles.fieldsContainer}>
        <fieldset>
          <legend>General</legend>
          
          <div>
            <label htmlFor="background">Background: </label>
            <input type="file" name="background" required accept="image/png" onChange={handleBackgroundFileChange} />
          </div>

          <div>
            <label htmlFor="slot-borders">Slot borders: </label>
            <input type="file" name="slot-borders" required accept="image/png" onChange={handleSlotBordersFileChange} />
          </div>

          <div>
            <label htmlFor="ranks">Ranks: </label>
            <input type="file" name="ranks" required accept="image/png" onChange={handleRanksFileChange} />
          </div>

          <div>
            <label htmlFor="title">Title: </label>
            <input type="text" name="title" onChange={handleTitleChange} />
          </div>

          <div>
            <label htmlFor="top-right-text">Top right text: </label>
            <input type="text" name="top-right-text" onChange={handleTopRightTextChange} />
          </div>

          <div>
            <label htmlFor="bottom-left-text">Bottom left text: </label>
            <input type="text" name="bottom-left-text" onChange={handleBottomLeftTextChange} />
          </div>
        </fieldset>

        <fieldset>
          <legend>Participant 1</legend>
          <div>
            <label htmlFor="participant1-name">Name: </label>
            <input type="text" id="participant1-name" name="participant1-name" onChange={participantNameChangeHandler(1)} />
          </div>
          <div>
            <label htmlFor="participant1-thumbnail">Thumbnail: </label>
            <select className="thumbnail-selector" name="participant1-thumbnail" id="participant1-thumbnail" onChange={thumbnailSrcChangeHandler(1)}>
              <ThumbnailOptions></ThumbnailOptions>
            </select>
          </div>
        </fieldset>

        <fieldset>
          <legend>Participant 2</legend>
          <div>
            <label htmlFor="participant2-name">Name: </label>
            <input type="text" id="participant2-name" name="participant2-name" onChange={participantNameChangeHandler(2)} />
          </div>
          <div>
            <label htmlFor="participant2-thumbnail">Thumbnail: </label>
            <select className="thumbnail-selector" name="participant2-thumbnail" id="participant2-thumbnail" onChange={thumbnailSrcChangeHandler(2)}>
              <ThumbnailOptions></ThumbnailOptions>
            </select>
          </div>
        </fieldset>

        <fieldset>
          <legend>Participant 3</legend>
          <div></div>
          <label htmlFor="participant3-name">Name: </label>
          <input type="text" id="participant3-name" name="participant3-name" onChange={participantNameChangeHandler(3)} />
          <div>
            <label htmlFor="participant3-thumbnail">Thumbnail: </label>
            <select className="thumbnail-selector" name="participant3-thumbnail" id="participant3-thumbnail" onChange={thumbnailSrcChangeHandler(3)}>
              <ThumbnailOptions></ThumbnailOptions>
            </select>
          </div>
        </fieldset>

        <fieldset>
          <legend>Participant 4</legend>
          <div>
            <label htmlFor="participant4-name">Name: </label>
            <input type="text" id="participant4-name" name="participant4-name" onChange={participantNameChangeHandler(4)} />
          </div>
          <div>
            <label htmlFor="participant4-thumbnail">Thumbnail: </label>
            <select className="thumbnail-selector" name="participant4-thumbnail" id="participant4-thumbnail" onChange={thumbnailSrcChangeHandler(4)}>
              <ThumbnailOptions></ThumbnailOptions>
            </select>
          </div>
        </fieldset>

        <fieldset>
          <legend>Participant 5</legend>
          <div>
            <label htmlFor="participant5-name">Participant 5: </label>
            <input type="text" id="participant5-name" name="participant5-name" onChange={participantNameChangeHandler(5)} />
          </div>
          <div>
            <label htmlFor="participant5-thumbnail">Thumbnail: </label>
            <select className="thumbnail-selector" name="participant5-thumbnail" id="participant5-thumbnail" onChange={thumbnailSrcChangeHandler(5)}>
              <ThumbnailOptions></ThumbnailOptions>
            </select>
          </div>
        </fieldset>

        <fieldset>
          <legend>Participant 6</legend>
          <div>
            <label htmlFor="participant6-name">Name: </label>
            <input type="text" id="participant6-name" name="participant6-name" onChange={participantNameChangeHandler(6)} />
          </div>
          <div>
            <label htmlFor="participant6-thumbnail">Thumbnail: </label>
            <select className="thumbnail-selector" name="participant6-thumbnail" id="participant6-thumbnail" onChange={thumbnailSrcChangeHandler(6)}>
              <ThumbnailOptions></ThumbnailOptions>
            </select>
          </div>
        </fieldset>

        <fieldset>
          <legend>Participant 7</legend>
          <div>
            <label htmlFor="participant7-name">Name: </label>
            <input type="text" id="participant7-name" name="participant7-name" onChange={participantNameChangeHandler(7)} />
          </div>
          <div>
            <label htmlFor="participant7-thumbnail">Thumbnail: </label>
            <select className="thumbnail-selector" name="participant7-thumbnail" id="participant7-thumbnail" onChange={thumbnailSrcChangeHandler(7)}>
              <ThumbnailOptions></ThumbnailOptions>
            </select>
          </div>
        </fieldset>

        <fieldset>
          <legend>Participant 8</legend>
          <div>
            <label htmlFor="participant8-name">Name: </label>
            <input type="text" id="participant8-name" name="participant8-name" onChange={participantNameChangeHandler(8)} />
          </div>
          <div>
            <label htmlFor="participant8-thumbnail">Thumbnail: </label>
            <select className="thumbnail-selector" name="participant8-thumbnail" id="participant8-thumbnail" onChange={thumbnailSrcChangeHandler(8)}>
              <ThumbnailOptions></ThumbnailOptions>
            </select>
          </div>
        </fieldset>
      </div>

      <div className={styles.canvasContainer}>
        <GraphicCanvas
          height={1080}
          width={1920}
          backgroundFile={backgroundFile}
          slotBordersFile={slotBordersFile}
          ranksFile={ranksFile}
          title={title}
          topRightText={topRightText}
          bottomLeftText={bottomLeftText}
          rankToParticipantName={rankToParticipantName}
          rankToThumbnailSrc={rankToThumbnailSrc}
        />
      </div>
    </div>
  );
}

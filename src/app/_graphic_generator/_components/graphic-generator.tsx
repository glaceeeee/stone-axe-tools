'use client';

import React, { useState } from "react";
import GraphicCanvas from "./graphic-canvas";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const thumbnailOptions = [
  {
    fileName: `${basePath}/thumbnails/hBP03-006_Inugami-Korone.png`,
    optionText: "Inugami Korone",
  },
  {
    fileName: `${basePath}/thumbnails/hBP06-001_Raora-Panthera.png`,
    optionText: "Raora Panthera",
  },
  {
    fileName: `${basePath}/thumbnails/hBP06-003_Kazama-Iroha.png`,
    optionText: "Kazama Iroha",
  },
  {
    fileName: `${basePath}/thumbnails/hBP06-004_Nakiri-Ayame.png`,
    optionText: "Nakiri Ayame",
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
    <>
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
    </>
  );
}

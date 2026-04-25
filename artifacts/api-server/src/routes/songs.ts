import { Router, type IRouter } from "express";
import { findSong, listGenres, SONGS, toFullSong, toSummary } from "../lib/songs";

const router: IRouter = Router();

router.get("/songs", (_req, res) => {
  res.json({
    songs: SONGS.map(toSummary),
    genres: listGenres(),
  });
});

router.get("/songs/:id", (req, res) => {
  const song = findSong(req.params.id);
  if (!song) {
    res.status(404).json({
      error: "not_found",
      message: `Song "${req.params.id}" was not found.`,
    });
    return;
  }
  res.json(toFullSong(song));
});

export default router;

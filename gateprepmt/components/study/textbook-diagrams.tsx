"use client";

import React from "react";
import type { TextbookDiagramId } from "@/lib/study/types";
import {
  BondingEnergyWellDiagram,
  CarnotClausiusPtDiagram,
  CrystalVoidsDiagram,
  EllinghamDiagram,
  FeCLeverDiagram,
  PourbaixEvansDiagram,
  RegularSolutionDiagram,
  SchmidSlipTwinDiagram,
  TttCctDiagram,
  XrdBraggDiagram,
} from "@/components/study/diagrams-core";
import {
  BiotLumpedHeatDiagram,
  BlastFurnaceRistDiagram,
  ChvorinovSupercoolingDiagram,
  DislocationHallPetchDiagram,
  FractureParisCreepDiagram,
  FrothFlotationDiagram,
  MohrYieldDiagram,
  PipeBoundaryTransportDiagram,
  RollingForgingDiagram,
  ShrinkingCoreDiagram,
  SteelmakingRefiningDiagram,
  WireDrawingFldDiagram,
} from "@/components/study/diagrams-applied";

export function TextbookDiagramRenderer({ id }: { id: TextbookDiagramId }) {
  switch (id) {
    case "xrd-bragg":
      return <XrdBraggDiagram />;
    case "crystal-voids":
      return <CrystalVoidsDiagram />;
    case "fe-c-lever":
      return <FeCLeverDiagram />;
    case "ttt-cct":
      return <TttCctDiagram />;
    case "ellingham-explorer":
      return <EllinghamDiagram />;
    case "pourbaix-evans":
      return <PourbaixEvansDiagram />;
    case "regular-solution":
      return <RegularSolutionDiagram />;
    case "pipe-boundary-transport":
      return <PipeBoundaryTransportDiagram />;
    case "biot-lumped-heat":
      return <BiotLumpedHeatDiagram />;
    case "blast-furnace-rist":
      return <BlastFurnaceRistDiagram />;
    case "steelmaking-refining":
      return <SteelmakingRefiningDiagram />;
    case "mohr-yield":
      return <MohrYieldDiagram />;
    case "dislocation-hall-petch":
      return <DislocationHallPetchDiagram />;
    case "fracture-paris-creep":
      return <FractureParisCreepDiagram />;
    case "rolling-forging":
      return <RollingForgingDiagram />;
    case "chvorinov-supercooling":
      return <ChvorinovSupercoolingDiagram />;
    case "bonding-energy-well":
      return <BondingEnergyWellDiagram />;
    case "carnot-clausius-pt":
      return <CarnotClausiusPtDiagram />;
    case "schmid-slip-twin":
      return <SchmidSlipTwinDiagram />;
    case "shrinking-core":
      return <ShrinkingCoreDiagram />;
    case "froth-flotation":
      return <FrothFlotationDiagram />;
    case "wire-drawing-fld":
      return <WireDrawingFldDiagram />;
  }
}

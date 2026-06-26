export const templates = {
  axialTurbine: {
    numberOfRows: 2,
    inletValues: {
      Po: 16.0e5,
      To: 1600,
      cp: 1100,
      gamma: 1.33,
    },
    surfaceReynoldsValues: {
      re_surf: 5e5,
    },
    meanLineType: "axial_turbine",
    axialTurbineValues: {
      mdot: 500,
      rrms: 1.0,
      psi: 1.6,
      phi2: 0.6,
      Ma2: 0.7,
      fac_Ma3_rel: 1.0,
      zeta: [1.0, 1.0],
      Ys: [0.02, 0.05],
    },
    annulusType: "fixed_axial_chord",
    fixedAxialChordValues: {
      cx_gap: [0.1, 0.06, 0.1],
      cx_row: [0.1, 0.1],
    },
    bladeValues: [
      {
        spf: 0.5,
        thick: "0.04, 0.12, 0.35, 0.2, 0.0, 0.15",
        camber: "0, 0, 0.0",
      },
      {
        spf: 0.5,
        thick: "0.04, 0.12, 0.35, 0.2, 0.0, 0.15",
        camber: "0, 0, 0.0",
      },
    ],
    nBladeValues: [{ Co: 0.6 }, { Co: 0.6 }],
  },

  turbineCascade: {
    numberOfRows: 2,
    inletValues: {
      Po: 1e5,
      To: 300,
      cp: 1005,
      gamma: 1.4,
    },
    surfaceReynoldsValues: { re_surf: 4e5 },
    meanLineType: "turbine_cascade",
    turbineCascadeValues: {
      span: [0.01, 0.011],
      Alpha: [40, -65.0],
      Ma2: 0.6,
      Yh: 0.029,
      htr: 0.99,
    },
    annulusType: "default",
    defaultValues: {
      AR_gap: [1.0, 1.0],
      AR_chord: [2.0],
    },
    bladeValues: [
      {
        spf: 0.5,
        thick: "0.05, 0.12, 0.3, 0, 0.03, 0.18",
        camber: "10, -2, 0.0",
      },
    ],
    nBladeValues: [
      {
        Co: 0.7,
      },
    ],
  },
};

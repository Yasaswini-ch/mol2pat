window.MTP_BUNDLE = {
 "provenance": {
  "commit": "39099dc",
  "dirty": false,
  "generated": "2026-12-29",
  "split": "v2 balanced",
  "split_dir": "C:/Opensource/Moltopa/molecule-to-patient/data/splits_scaffold_balanced",
  "model": "models/baseline_rf_splits_scaffold_balanced.joblib",
  "dose_mg_per_kg": 1.0,
  "alphas": [
   0.05,
   0.1,
   0.2,
   0.3
  ],
  "headline_alpha": 0.1
 },
 "accuracy": {
  "cl": {
   "n": 183.0,
   "r2_log10": 0.335524,
   "rmse_log10": 0.531176,
   "r2_linear": 0.033769,
   "rmse_linear": 1.278355,
   "gmfe": 2.478201,
   "afe": 0.960508,
   "within_2fold": 0.502732,
   "within_3fold": 0.677596,
   "above_hepatic_flow": 0.0
  },
  "vdss": {
   "n": 183.0,
   "r2_log10": 0.503405,
   "rmse_log10": 0.45259,
   "r2_linear": 0.172933,
   "rmse_linear": 8.703111,
   "gmfe": 2.216486,
   "afe": 0.868831,
   "within_2fold": 0.568306,
   "within_3fold": 0.715847
  }
 },
 "coverage": {
  "cl": [
   {
    "nominal": 0.95,
    "empirical": 0.967213,
    "ci_lo": 0.930325,
    "ci_hi": 0.984889,
    "half_width_log10": 1.343615,
    "fold_either_side": 22.060492,
    "n": 183.0
   },
   {
    "nominal": 0.9,
    "empirical": 0.918033,
    "ci_lo": 0.869176,
    "ci_hi": 0.9497,
    "half_width_log10": 0.941321,
    "fold_either_side": 8.736169,
    "n": 183.0
   },
   {
    "nominal": 0.8,
    "empirical": 0.819672,
    "ci_lo": 0.757581,
    "ci_hi": 0.868618,
    "half_width_log10": 0.634339,
    "fold_either_side": 4.308633,
    "n": 183.0
   },
   {
    "nominal": 0.7,
    "empirical": 0.677596,
    "ci_lo": 0.606825,
    "ci_hi": 0.741064,
    "half_width_log10": 0.478744,
    "fold_either_side": 3.011234,
    "n": 183.0
   }
  ],
  "vdss": [
   {
    "nominal": 0.95,
    "empirical": 0.956284,
    "ci_lo": 0.91612,
    "ci_hi": 0.977685,
    "half_width_log10": 0.951496,
    "fold_either_side": 8.943261,
    "n": 183.0
   },
   {
    "nominal": 0.9,
    "empirical": 0.907104,
    "ci_lo": 0.856276,
    "ci_hi": 0.941191,
    "half_width_log10": 0.76938,
    "fold_either_side": 5.880031,
    "n": 183.0
   },
   {
    "nominal": 0.8,
    "empirical": 0.79235,
    "ci_lo": 0.727866,
    "ci_hi": 0.844811,
    "half_width_log10": 0.556112,
    "fold_either_side": 3.598418,
    "n": 183.0
   },
   {
    "nominal": 0.7,
    "empirical": 0.68306,
    "ci_lo": 0.612473,
    "ci_hi": 0.746119,
    "half_width_log10": 0.420438,
    "fold_either_side": 2.632922,
    "n": 183.0
   }
  ]
 },
 "quantiles_90": {
  "cl": 0.941321,
  "vdss": 0.76938
 },
 "literature": {
  "Jia 2025 hierarchical ML": {
   "auc_within_2fold": 0.6,
   "auc_within_5fold": 0.92
  },
  "Jia 2025 hybrid PBPK": {
   "auc_within_2fold": 0.43,
   "auc_within_5fold": 0.8
  },
  "Li 2024 ML-PBPK": {
   "auc_within_2fold": 0.65,
   "auc_within_3fold": 0.825
  },
  "Geci 2024 best free (PO)": {
   "auc_within_2fold": 0.39,
   "auc_within_5fold": 0.66
  },
  "Jost 2026 CMT-PINN (rat)": {
   "conc_within_2fold": 0.659,
   "conc_within_3fold": 0.835
  }
 },
 "compounds": [
  {
   "inchikey": "AAOVKJBEBIDNHE-UHFFFAOYSA-N",
   "name": "Diazepam",
   "smiles": "CN1C(=O)CN=C(c2ccccc2)c2cc(Cl)ccc21",
   "cl_pred_log10": -0.892287,
   "cl_obs_log10": -1.642065,
   "vd_pred_log10": 0.13381,
   "vd_obs_log10": 0.0,
   "spread_cl": 0.520952,
   "spread_vd": 0.497401,
   "auc_pred": 7803.451,
   "auc_obs": 43859.649,
   "cmax_pred": 734.835,
   "cmax_obs": 1000.0,
   "abs_error_cl": 0.749778,
   "abs_error_vd": 0.13381,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.58,
   "pc": [
    -0.5068,
    0.1928,
    -1.0
   ]
  },
  {
   "inchikey": "ADFOJJHRTBFFOF-RBRWEJTLSA-N",
   "name": "Estramustine phosphate",
   "smiles": "C[C@]12CC[C@@H]3c4ccc(OC(=O)N(CCCl)CCCl)cc4CC[C@H]3[C@@H]1CC[C@@H]2OP(=O)(O)O",
   "cl_pred_log10": -0.550831,
   "cl_obs_log10": -1.248721,
   "vd_pred_log10": -0.080429,
   "vd_obs_log10": -0.920819,
   "spread_cl": 0.558694,
   "spread_vd": 0.78202,
   "auc_pred": 3554.929,
   "auc_obs": 17730.496,
   "cmax_pred": 1203.452,
   "cmax_obs": 8333.333,
   "abs_error_cl": 0.69789,
   "abs_error_vd": 0.84039,
   "covered_auc": true,
   "covered_cmax": false,
   "nn_tanimoto_train": 0.2209,
   "pc": [
    -0.0606,
    0.3364,
    0.6718
   ]
  },
  {
   "inchikey": "AFCGFAGUEYAMAO-UHFFFAOYSA-N",
   "name": "Acamprosate",
   "smiles": "CC(=O)NCCCS(=O)(=O)O",
   "cl_pred_log10": -0.520022,
   "cl_obs_log10": -0.647817,
   "vd_pred_log10": -0.352435,
   "vd_obs_log10": -0.522879,
   "spread_cl": 0.501965,
   "spread_vd": 0.326763,
   "auc_pred": 3311.477,
   "auc_obs": 4444.444,
   "cmax_pred": 2251.307,
   "cmax_obs": 3333.333,
   "abs_error_cl": 0.127796,
   "abs_error_vd": 0.170444,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.3333,
   "pc": [
    -0.1264,
    -0.0388,
    0.4204
   ]
  },
  {
   "inchikey": "AGOYDEPGAOXOCK-WLLSWQJKSA-N",
   "name": null,
   "smiles": "CC[C@H]1OC(=O)C(C)[C@@H](O[C@H]2C[C@@](C)(OC)[C@@H](O)[C@H](C)O2)[C@H](C)[C@@H](O[C@@H]2O[C@H](C)C[C@H](N(C)C)[C@H]2O)[C@](C)(OC)CC(C)C(=O)C(C)[C@@H](O)[C@]1(C)O",
   "cl_pred_log10": -0.551787,
   "cl_obs_log10": -0.358526,
   "vd_pred_log10": 0.105575,
   "vd_obs_log10": 0.176091,
   "spread_cl": 0.686543,
   "spread_vd": 0.532313,
   "auc_pred": 3562.762,
   "auc_obs": 2283.105,
   "cmax_pred": 784.197,
   "cmax_obs": 666.667,
   "abs_error_cl": 0.193261,
   "abs_error_vd": 0.070516,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.3182,
   "pc": [
    1.0,
    0.5588,
    0.9016
   ]
  },
  {
   "inchikey": "AGRCGQSFFMCBRE-UXMRNZNESA-N",
   "name": null,
   "smiles": "CC(=N)N1CC[C@H](Oc2ccc(C(Cc3ccc4ccc(C(=N)N)cc4c3)C(=O)O)cc2)C1",
   "cl_pred_log10": -0.894808,
   "cl_obs_log10": -0.952336,
   "vd_pred_log10": -0.396612,
   "vd_obs_log10": 0.190332,
   "spread_cl": 0.676982,
   "spread_vd": 0.387209,
   "auc_pred": 7848.891,
   "auc_obs": 8960.573,
   "cmax_pred": 2492.364,
   "cmax_obs": 645.161,
   "abs_error_cl": 0.057527,
   "abs_error_vd": 0.586943,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.378,
   "pc": [
    0.0162,
    -0.0925,
    0.4436
   ]
  },
  {
   "inchikey": "AHZBEVXBKNYXPU-UHFFFAOYSA-N",
   "name": "Distigmine",
   "smiles": "CN(CCCCCCN(C)C(=O)Oc1ccc[n+](C)c1)C(=O)Oc1ccc[n+](C)c1",
   "cl_pred_log10": -0.321009,
   "cl_obs_log10": -1.920819,
   "vd_pred_log10": 0.043884,
   "vd_obs_log10": 0.0,
   "spread_cl": 0.352831,
   "spread_vd": 0.52336,
   "auc_pred": 2094.154,
   "auc_obs": 83333.333,
   "cmax_pred": 903.89,
   "cmax_obs": 1000.0,
   "abs_error_cl": 1.59981,
   "abs_error_vd": 0.043884,
   "covered_auc": false,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.6842,
   "pc": [
    -0.1347,
    -0.0168,
    0.1902
   ]
  },
  {
   "inchikey": "AKPLHCDWDRPJGD-UHFFFAOYSA-N",
   "name": "Desmethyldiazepam",
   "smiles": "O=C1CN=C(c2ccccc2)c2cc(Cl)ccc2N1",
   "cl_pred_log10": -1.079397,
   "cl_obs_log10": -2.142668,
   "vd_pred_log10": 0.019532,
   "vd_obs_log10": -0.346787,
   "spread_cl": 0.54259,
   "spread_vd": 0.40167,
   "auc_pred": 12005.954,
   "auc_obs": 138888.889,
   "cmax_pred": 956.022,
   "cmax_obs": 2222.222,
   "abs_error_cl": 1.063271,
   "abs_error_vd": 0.366319,
   "covered_auc": false,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.5208,
   "pc": [
    -0.5346,
    0.2867,
    -1.0
   ]
  },
  {
   "inchikey": "ANJMFZGRGHQXMA-VMPREFPWSA-N",
   "name": null,
   "smiles": "COc1ccc2cc1Oc1ccc(cc1)C[C@H]1c3cc(c(OC)cc3CCN1C)Oc1c(OC)c(OC)c(Br)c3c1[C@H](C2)N(C)CC3",
   "cl_pred_log10": -0.722963,
   "cl_obs_log10": -0.239578,
   "vd_pred_log10": 0.227673,
   "vd_obs_log10": 1.70757,
   "spread_cl": 0.469214,
   "spread_vd": 0.740527,
   "auc_pred": 5284.007,
   "auc_obs": 1736.111,
   "cmax_pred": 592.007,
   "cmax_obs": 19.608,
   "abs_error_cl": 0.483386,
   "abs_error_vd": 1.479897,
   "covered_auc": true,
   "covered_cmax": false,
   "nn_tanimoto_train": 0.5529,
   "pc": [
    0.0687,
    0.1177,
    0.0701
   ]
  },
  {
   "inchikey": "AOJJSUZBOXZQNB-TZSSRYMLSA-N",
   "name": "Doxorubicin",
   "smiles": "COc1cccc2c1C(=O)c1c(O)c3c(c(O)c1C2=O)C[C@@](O)(C(=O)CO)C[C@@H]3O[C@H]1C[C@H](N)[C@H](O)[C@H](C)O1",
   "cl_pred_log10": -0.161464,
   "cl_obs_log10": -0.045757,
   "vd_pred_log10": 1.065755,
   "vd_obs_log10": 1.342423,
   "spread_cl": 0.462135,
   "spread_vd": 0.562978,
   "auc_pred": 1450.32,
   "auc_obs": 1111.111,
   "cmax_pred": 85.95,
   "cmax_obs": 45.455,
   "abs_error_cl": 0.115706,
   "abs_error_vd": 0.276668,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.8961,
   "pc": [
    1.0,
    0.9333,
    -0.8538
   ]
  },
  {
   "inchikey": "AOJJSUZBOXZQNB-VTZDEGQISA-N",
   "name": "Epirubicin",
   "smiles": "COc1cccc2c1C(=O)c1c(O)c3c(c(O)c1C2=O)C[C@@](O)(C(=O)CO)C[C@@H]3O[C@H]1C[C@H](N)[C@@H](O)[C@H](C)O1",
   "cl_pred_log10": -0.161347,
   "cl_obs_log10": 0.079181,
   "vd_pred_log10": 1.063415,
   "vd_obs_log10": 1.653213,
   "spread_cl": 0.469731,
   "spread_vd": 0.56693,
   "auc_pred": 1449.928,
   "auc_obs": 833.333,
   "cmax_pred": 86.414,
   "cmax_obs": 22.222,
   "abs_error_cl": 0.240528,
   "abs_error_vd": 0.589797,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.8718,
   "pc": [
    1.0,
    0.9275,
    -0.8479
   ]
  },
  {
   "inchikey": "BCGWQEUPMDMJNV-UHFFFAOYSA-N",
   "name": "Imipramine",
   "smiles": "CN(C)CCCN1c2ccccc2CCc2ccccc21",
   "cl_pred_log10": -0.182515,
   "cl_obs_log10": -0.107905,
   "vd_pred_log10": 1.01425,
   "vd_obs_log10": 1.079181,
   "spread_cl": 0.232893,
   "spread_vd": 0.311143,
   "auc_pred": 1522.352,
   "auc_obs": 1282.051,
   "cmax_pred": 96.772,
   "cmax_obs": 83.333,
   "abs_error_cl": 0.07461,
   "abs_error_vd": 0.064931,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.6111,
   "pc": [
    -0.4788,
    0.2304,
    -0.2261
   ]
  },
  {
   "inchikey": "BFPYWIDHMRZLRN-SLHNCBLASA-N",
   "name": "Ethinylestradiol",
   "smiles": "C#C[C@]1(O)CC[C@H]2[C@@H]3CCc4cc(O)ccc4[C@H]3CC[C@@]21C",
   "cl_pred_log10": -0.052381,
   "cl_obs_log10": -0.376751,
   "vd_pred_log10": 0.243022,
   "vd_obs_log10": 0.633468,
   "spread_cl": 0.484393,
   "spread_vd": 0.521735,
   "auc_pred": 1128.186,
   "auc_obs": 2380.952,
   "cmax_pred": 571.45,
   "cmax_obs": 232.558,
   "abs_error_cl": 0.32437,
   "abs_error_vd": 0.390447,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.4394,
   "pc": [
    -0.1824,
    0.496,
    0.5612
   ]
  },
  {
   "inchikey": "BHXLLRXDAYEMPP-LRHAYUFXSA-N",
   "name": null,
   "smiles": "CON=C(C(=O)NC1C(=O)N2C(C(=O)[O-])=C(C[n+]3ccc(N)n3CCO)CS[C@H]12)c1csc(N)n1",
   "cl_pred_log10": -0.766529,
   "cl_obs_log10": -0.973875,
   "vd_pred_log10": -0.735545,
   "vd_obs_log10": -0.522879,
   "spread_cl": 0.433562,
   "spread_vd": 0.237723,
   "auc_pred": 5841.559,
   "auc_obs": 9416.196,
   "cmax_pred": 5439.33,
   "cmax_obs": 3333.333,
   "abs_error_cl": 0.207347,
   "abs_error_vd": 0.212667,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.6848,
   "pc": [
    0.7208,
    -1.0,
    -0.431
   ]
  },
  {
   "inchikey": "BMKDZUISNHGIBY-ZETCQYMHSA-N",
   "name": "Dexrazoxane",
   "smiles": "C[C@@H](CN1CC(=O)NC(=O)C1)N1CC(=O)NC(=O)C1",
   "cl_pred_log10": -0.654656,
   "cl_obs_log10": -0.730487,
   "vd_pred_log10": -0.092595,
   "vd_obs_log10": -0.259637,
   "spread_cl": 0.410544,
   "spread_vd": 0.330092,
   "auc_pred": 4514.979,
   "auc_obs": 5376.344,
   "cmax_pred": 1237.642,
   "cmax_obs": 1818.182,
   "abs_error_cl": 0.075831,
   "abs_error_vd": 0.167042,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.2195,
   "pc": [
    -0.1494,
    -0.0,
    0.1071
   ]
  },
  {
   "inchikey": "BMPDWHIDQYTSHX-UHFFFAOYSA-N",
   "name": "Licarbazepine",
   "smiles": "NC(=O)N1c2ccccc2CC(O)c2ccccc21",
   "cl_pred_log10": -0.709024,
   "cl_obs_log10": -1.277366,
   "vd_pred_log10": 0.037934,
   "vd_obs_log10": -0.142668,
   "spread_cl": 0.597134,
   "spread_vd": 0.538902,
   "auc_pred": 5117.097,
   "auc_obs": 18939.394,
   "cmax_pred": 916.359,
   "cmax_obs": 1388.889,
   "abs_error_cl": 0.568342,
   "abs_error_vd": 0.180602,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.2931,
   "pc": [
    -0.1268,
    0.0886,
    -0.0116
   ]
  },
  {
   "inchikey": "BNRNXUUZRGQAQC-UHFFFAOYSA-N",
   "name": "Sildenafil",
   "smiles": "CCCc1nn(C)c2c(=O)[nH]c(-c3cc(S(=O)(=O)N4CCN(C)CC4)ccc3OCC)nc12",
   "cl_pred_log10": -0.649131,
   "cl_obs_log10": -0.267606,
   "vd_pred_log10": 0.24194,
   "vd_obs_log10": 0.133539,
   "spread_cl": 0.610702,
   "spread_vd": 0.567818,
   "auc_pred": 4457.912,
   "auc_obs": 1851.852,
   "cmax_pred": 572.875,
   "cmax_obs": 735.294,
   "abs_error_cl": 0.381525,
   "abs_error_vd": 0.108401,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.3913,
   "pc": [
    -0.1068,
    0.0232,
    -0.275
   ]
  },
  {
   "inchikey": "BOFQWVMAQOTZIW-UHFFFAOYSA-N",
   "name": "Deferasirox",
   "smiles": "O=C(O)c1ccc(-n2nc(-c3ccccc3O)nc2-c2ccccc2O)cc1",
   "cl_pred_log10": -1.040936,
   "cl_obs_log10": -1.297569,
   "vd_pred_log10": -0.562645,
   "vd_obs_log10": -0.69897,
   "spread_cl": 0.612012,
   "spread_vd": 0.569447,
   "auc_pred": 10988.45,
   "auc_obs": 19841.27,
   "cmax_pred": 3652.957,
   "cmax_obs": 5000.0,
   "abs_error_cl": 0.256633,
   "abs_error_vd": 0.136325,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.2449,
   "pc": [
    -0.1526,
    -0.0538,
    -0.4331
   ]
  },
  {
   "inchikey": "BPKAHTKRCLCHEA-UBFJEZKGSA-N",
   "name": "Paricalcitol",
   "smiles": "C[C@H](/C=C/[C@H](C)C(C)(C)O)[C@H]1CC[C@H]2/C(=C/C=C3C[C@@H](O)C[C@H](O)C3)CCC[C@]12C",
   "cl_pred_log10": -0.902752,
   "cl_obs_log10": -1.272459,
   "vd_pred_log10": 0.157181,
   "vd_obs_log10": -0.387216,
   "spread_cl": 0.638857,
   "spread_vd": 0.76987,
   "auc_pred": 7993.784,
   "auc_obs": 18726.592,
   "cmax_pred": 696.337,
   "cmax_obs": 2439.024,
   "abs_error_cl": 0.369706,
   "abs_error_vd": 0.544397,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.4667,
   "pc": [
    0.0741,
    0.213,
    0.8448
   ]
  },
  {
   "inchikey": "BPQMGSKTAYIVFO-UHFFFAOYSA-N",
   "name": "Vismodegib",
   "smiles": "CS(=O)(=O)c1ccc(C(=O)Nc2ccc(Cl)c(-c3ccccn3)c2)c(Cl)c1",
   "cl_pred_log10": -1.166943,
   "cl_obs_log10": -3.221849,
   "vd_pred_log10": -0.022977,
   "vd_obs_log10": -0.638272,
   "spread_cl": 0.518216,
   "spread_vd": 0.543219,
   "auc_pred": 14687.343,
   "auc_obs": 1666666.667,
   "cmax_pred": 1054.332,
   "cmax_obs": 4347.826,
   "abs_error_cl": 2.054906,
   "abs_error_vd": 0.615295,
   "covered_auc": false,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.2836,
   "pc": [
    -0.3715,
    0.0013,
    -0.4343
   ]
  },
  {
   "inchikey": "BWWVAEOLVKTZFQ-LIYHIKFFSA-N",
   "name": null,
   "smiles": "CC1(C)S[C@@H]2C(/N=C/N3CCCCCC3)C(=O)N2C1C(=O)O",
   "cl_pred_log10": -0.801769,
   "cl_obs_log10": -0.422508,
   "vd_pred_log10": -0.659766,
   "vd_obs_log10": -0.431798,
   "spread_cl": 0.377342,
   "spread_vd": 0.189817,
   "auc_pred": 6335.322,
   "auc_obs": 2645.503,
   "cmax_pred": 4568.423,
   "cmax_obs": 2702.703,
   "abs_error_cl": 0.379261,
   "abs_error_vd": 0.227968,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.4483,
   "pc": [
    0.1197,
    -0.1618,
    0.0446
   ]
  },
  {
   "inchikey": "CARRCRVKWDEWCD-UHFFFAOYSA-N",
   "name": null,
   "smiles": "Oc1cc2cc(CCN3CCN(c4nsc5ccccc45)CC3)c(Cl)cc2[nH]1",
   "cl_pred_log10": -0.117798,
   "cl_obs_log10": -0.514279,
   "vd_pred_log10": 0.640714,
   "vd_obs_log10": 0.0,
   "spread_cl": 0.649907,
   "spread_vd": 0.508872,
   "auc_pred": 1311.59,
   "auc_obs": 3267.974,
   "cmax_pred": 228.71,
   "cmax_obs": 1000.0,
   "abs_error_cl": 0.39648,
   "abs_error_vd": 0.640714,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.2658,
   "pc": [
    -0.4815,
    -0.0898,
    -0.6455
   ]
  },
  {
   "inchikey": "CGMJQQJSWIRRRL-UHFFFAOYSA-N",
   "name": "Phenazepam",
   "smiles": "O=C1CN=C(c2ccccc2Cl)c2cc(Br)ccc2N1",
   "cl_pred_log10": -0.982888,
   "cl_obs_log10": -2.522879,
   "vd_pred_log10": 0.099154,
   "vd_obs_log10": -1.05061,
   "spread_cl": 0.504601,
   "spread_vd": 0.464925,
   "auc_pred": 9613.633,
   "auc_obs": 333333.333,
   "cmax_pred": 795.877,
   "cmax_obs": 11235.955,
   "abs_error_cl": 1.539991,
   "abs_error_vd": 1.149764,
   "covered_auc": false,
   "covered_cmax": false,
   "nn_tanimoto_train": 0.6458,
   "pc": [
    -0.4714,
    0.3689,
    -1.0
   ]
  },
  {
   "inchikey": "CHIFCDOIPRCHCF-UHFFFAOYSA-N",
   "name": "Delorazepam (Chlordesmethyldiazepam)",
   "smiles": "O=C1CN=C(c2ccccc2Cl)c2cc(Cl)ccc2N1",
   "cl_pred_log10": -1.082849,
   "cl_obs_log10": -1.9914,
   "vd_pred_log10": 0.102626,
   "vd_obs_log10": 0.342423,
   "spread_cl": 0.573615,
   "spread_vd": 0.491217,
   "auc_pred": 12101.767,
   "auc_obs": 98039.216,
   "cmax_pred": 789.539,
   "cmax_obs": 454.545,
   "abs_error_cl": 0.908551,
   "abs_error_vd": 0.239796,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.5306,
   "pc": [
    -0.5178,
    0.3837,
    -1.0
   ]
  },
  {
   "inchikey": "COUYJEVMBVSIHV-SFHVURJKSA-N",
   "name": "Olodaterol",
   "smiles": "COc1ccc(CC(C)(C)NC[C@H](O)c2cc(O)cc3c2OCC(=O)N3)cc1",
   "cl_pred_log10": -1.242798,
   "cl_obs_log10": -0.126679,
   "vd_pred_log10": 0.091527,
   "vd_obs_log10": 1.200029,
   "spread_cl": 0.879379,
   "spread_vd": 0.543935,
   "auc_pred": 17490.316,
   "auc_obs": 1338.688,
   "cmax_pred": 809.978,
   "cmax_obs": 63.091,
   "abs_error_cl": 1.116118,
   "abs_error_vd": 1.108502,
   "covered_auc": false,
   "covered_cmax": false,
   "nn_tanimoto_train": 0.2533,
   "pc": [
    0.019,
    0.1196,
    0.3196
   ]
  },
  {
   "inchikey": "CTMCWCONSULRHO-UHQPFXKFSA-N",
   "name": null,
   "smiles": "COc1cccc2c1C(=O)c1c(O)c3c(c(O)c1C2=O)C[C@@](O)(C(=O)CO)C[C@@H]3O[C@H]1C[C@H](N2CCO[C@H](OC)C2)[C@H](O)[C@H](C)O1",
   "cl_pred_log10": -0.198653,
   "cl_obs_log10": -0.03659,
   "vd_pred_log10": 0.975876,
   "vd_obs_log10": 1.690196,
   "spread_cl": 0.570019,
   "spread_vd": 0.710407,
   "auc_pred": 1579.984,
   "auc_obs": 1087.903,
   "cmax_pred": 105.712,
   "cmax_obs": 20.408,
   "abs_error_cl": 0.162063,
   "abs_error_vd": 0.71432,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.6702,
   "pc": [
    1.0,
    0.9282,
    -0.9183
   ]
  },
  {
   "inchikey": "CXHKZHZLDMQGFF-LNUXAPHWSA-N",
   "name": null,
   "smiles": "CON=C(C(=O)NC1C(=O)N2C(C(=O)O)=C(CSc3cnns3)CS[C@H]12)c1csc(N)n1",
   "cl_pred_log10": -0.930411,
   "cl_obs_log10": -0.609065,
   "vd_pred_log10": -0.785604,
   "vd_obs_log10": -0.69897,
   "spread_cl": 0.566215,
   "spread_vd": 0.167861,
   "auc_pred": 8519.44,
   "auc_obs": 4065.041,
   "cmax_pred": 6103.849,
   "cmax_obs": 5000.0,
   "abs_error_cl": 0.321346,
   "abs_error_vd": 0.086634,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.7294,
   "pc": [
    0.7354,
    -1.0,
    -0.3054
   ]
  },
  {
   "inchikey": "CXOFVDLJLONNDW-UHFFFAOYSA-N",
   "name": "Phenytoin",
   "smiles": "O=C1NC(=O)C(c2ccccc2)(c2ccccc2)N1",
   "cl_pred_log10": -0.823566,
   "cl_obs_log10": -1.653647,
   "vd_pred_log10": -0.090416,
   "vd_obs_log10": -0.366532,
   "spread_cl": 0.760513,
   "spread_vd": 0.463857,
   "auc_pred": 6661.403,
   "auc_obs": 45045.045,
   "cmax_pred": 1231.447,
   "cmax_obs": 2325.581,
   "abs_error_cl": 0.830081,
   "abs_error_vd": 0.276116,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.4688,
   "pc": [
    -0.2589,
    0.1047,
    -0.185
   ]
  },
  {
   "inchikey": "CYQFCXCEBYINGO-IAGOWNOFSA-N",
   "name": "Dronabinol",
   "smiles": "CCCCCc1cc(O)c2c(c1)OC(C)(C)[C@@H]1CCC(C)=C[C@@H]21",
   "cl_pred_log10": -0.089149,
   "cl_obs_log10": -0.716699,
   "vd_pred_log10": 0.574227,
   "vd_obs_log10": 0.94939,
   "spread_cl": 0.502528,
   "spread_vd": 0.509673,
   "auc_pred": 1227.861,
   "auc_obs": 5208.333,
   "cmax_pred": 266.547,
   "cmax_obs": 112.36,
   "abs_error_cl": 0.62755,
   "abs_error_vd": 0.375163,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.3333,
   "pc": [
    -0.0247,
    0.2484,
    0.7462
   ]
  },
  {
   "inchikey": "CZTQZXZIADLWOZ-KPMSDPLLSA-N",
   "name": null,
   "smiles": "O=C(Cc1cccs1)NC1C(=O)N2C(C(=O)[O-])=C(C[n+]3ccccc3)CS[C@H]12",
   "cl_pred_log10": -0.695831,
   "cl_obs_log10": -0.703335,
   "vd_pred_log10": -0.756763,
   "vd_obs_log10": -0.337242,
   "spread_cl": 0.461962,
   "spread_vd": 0.253679,
   "auc_pred": 4963.991,
   "auc_obs": 5050.505,
   "cmax_pred": 5711.67,
   "cmax_obs": 2173.913,
   "abs_error_cl": 0.007504,
   "abs_error_vd": 0.419521,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.6087,
   "pc": [
    0.4277,
    -1.0,
    -0.3497
   ]
  },
  {
   "inchikey": "DCOPUUMXTXDBNB-UHFFFAOYSA-N",
   "name": "Diclofenac",
   "smiles": "O=C(O)Cc1ccccc1Nc1c(Cl)cccc1Cl",
   "cl_pred_log10": -0.72091,
   "cl_obs_log10": -0.677781,
   "vd_pred_log10": -0.876215,
   "vd_obs_log10": -0.657577,
   "spread_cl": 0.403887,
   "spread_vd": 0.278942,
   "auc_pred": 5259.082,
   "auc_obs": 4761.905,
   "cmax_pred": 7519.954,
   "cmax_obs": 4545.455,
   "abs_error_cl": 0.043129,
   "abs_error_vd": 0.218638,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.3333,
   "pc": [
    -0.281,
    0.0818,
    -0.1151
   ]
  },
  {
   "inchikey": "DDLIGBOFAVUZHB-UHFFFAOYSA-N",
   "name": "Midazolam",
   "smiles": "Cc1ncc2n1-c1ccc(Cl)cc1C(c1ccccc1F)=NC2",
   "cl_pred_log10": -0.68519,
   "cl_obs_log10": -0.497573,
   "vd_pred_log10": 0.182248,
   "vd_obs_log10": 0.041393,
   "spread_cl": 0.552443,
   "spread_vd": 0.512284,
   "auc_pred": 4843.837,
   "auc_obs": 3144.654,
   "cmax_pred": 657.283,
   "cmax_obs": 909.091,
   "abs_error_cl": 0.187617,
   "abs_error_vd": 0.140855,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.5263,
   "pc": [
    -0.601,
    0.2213,
    -1.0
   ]
  },
  {
   "inchikey": "DGBIGWXXNGSACT-UHFFFAOYSA-N",
   "name": "Clonazepam",
   "smiles": "O=C1CN=C(c2ccccc2Cl)c2cc([N+](=O)[O-])ccc2N1",
   "cl_pred_log10": -0.928193,
   "cl_obs_log10": -1.277366,
   "vd_pred_log10": -0.082376,
   "vd_obs_log10": 0.462398,
   "spread_cl": 0.528014,
   "spread_vd": 0.517065,
   "auc_pred": 8476.047,
   "auc_obs": 18939.394,
   "cmax_pred": 1208.86,
   "cmax_obs": 344.828,
   "abs_error_cl": 0.349173,
   "abs_error_vd": 0.544774,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.431,
   "pc": [
    -0.4879,
    0.3643,
    -1.0
   ]
  },
  {
   "inchikey": "DRLFMBDRBRZALE-UHFFFAOYSA-N",
   "name": "Melatonin",
   "smiles": "COc1ccc2[nH]cc(CCNC(C)=O)c2c1",
   "cl_pred_log10": -0.396178,
   "cl_obs_log10": -0.004365,
   "vd_pred_log10": 0.093182,
   "vd_obs_log10": 0.041393,
   "spread_cl": 0.485201,
   "spread_vd": 0.418327,
   "auc_pred": 2489.88,
   "auc_obs": 1010.101,
   "cmax_pred": 806.897,
   "cmax_obs": 909.091,
   "abs_error_cl": 0.391814,
   "abs_error_vd": 0.051789,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.3077,
   "pc": [
    -0.1542,
    0.0169,
    0.321
   ]
  },
  {
   "inchikey": "DRLXVNRHGMULCY-IAGOWNOFSA-N",
   "name": null,
   "smiles": "CC(C)=c1nc(N(C)S(C)(=O)=O)nc(-c2ccc(F)cc2)c1=CC[C@@H](O)C[C@@H](O)CC(=O)O",
   "cl_pred_log10": -0.697988,
   "cl_obs_log10": -0.180456,
   "vd_pred_log10": -0.573958,
   "vd_obs_log10": 0.230449,
   "spread_cl": 0.472375,
   "spread_vd": 0.376262,
   "auc_pred": 4988.706,
   "auc_obs": 1515.152,
   "cmax_pred": 3749.369,
   "cmax_obs": 588.235,
   "abs_error_cl": 0.517532,
   "abs_error_vd": 0.804407,
   "covered_auc": true,
   "covered_cmax": false,
   "nn_tanimoto_train": 0.5132,
   "pc": [
    -0.0757,
    -0.1347,
    0.1604
   ]
  },
  {
   "inchikey": "DYDCPNMLZGFQTM-UHFFFAOYSA-N",
   "name": "Delafloxacin",
   "smiles": "Nc1nc(-n2cc(C(=O)O)c(=O)c3cc(F)c(N4CC(O)C4)c(Cl)c32)c(F)cc1F",
   "cl_pred_log10": -0.910759,
   "cl_obs_log10": -0.854493,
   "vd_pred_log10": 0.002673,
   "vd_obs_log10": -0.455932,
   "spread_cl": 0.38886,
   "spread_vd": 0.498428,
   "auc_pred": 8142.517,
   "auc_obs": 7153.076,
   "cmax_pred": 993.863,
   "cmax_obs": 2857.143,
   "abs_error_cl": 0.056266,
   "abs_error_vd": 0.458605,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.4545,
   "pc": [
    -0.0444,
    -0.2517,
    -0.1948
   ]
  },
  {
   "inchikey": "DZVPGIORVGSQMC-UHFFFAOYSA-N",
   "name": "Penclomedine",
   "smiles": "COc1nc(C(Cl)(Cl)Cl)c(Cl)c(OC)c1Cl",
   "cl_pred_log10": -0.454448,
   "cl_obs_log10": 0.253822,
   "vd_pred_log10": 0.284493,
   "vd_obs_log10": 0.959041,
   "spread_cl": 0.416042,
   "spread_vd": 0.645045,
   "auc_pred": 2847.394,
   "auc_obs": 557.414,
   "cmax_pred": 519.406,
   "cmax_obs": 109.89,
   "abs_error_cl": 0.70827,
   "abs_error_vd": 0.674549,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.1642,
   "pc": [
    -0.2231,
    0.0339,
    0.0551
   ]
  },
  {
   "inchikey": "FBOZXECLQNJBKD-UHFFFAOYSA-N",
   "name": "Methotrexate",
   "smiles": "CN(Cc1cnc2nc(N)nc(N)c2n1)c1ccc(C(=O)NC(CCC(=O)O)C(=O)O)cc1",
   "cl_pred_log10": -0.712671,
   "cl_obs_log10": -0.899629,
   "vd_pred_log10": -0.043206,
   "vd_obs_log10": -0.366532,
   "spread_cl": 0.766473,
   "spread_vd": 0.544526,
   "auc_pred": 5160.258,
   "auc_obs": 7936.508,
   "cmax_pred": 1104.603,
   "cmax_obs": 2325.581,
   "abs_error_cl": 0.186958,
   "abs_error_vd": 0.323325,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.6528,
   "pc": [
    -0.1758,
    -0.2675,
    0.1235
   ]
  },
  {
   "inchikey": "FBYFJOVKHROJSY-UHFFFAOYSA-N",
   "name": null,
   "smiles": "CCCN(CCC)CCc1cccc2[nH]c(O)cc12",
   "cl_pred_log10": -0.038169,
   "cl_obs_log10": 0.255273,
   "vd_pred_log10": 0.455093,
   "vd_obs_log10": 0.886491,
   "spread_cl": 0.561772,
   "spread_vd": 0.521391,
   "auc_pred": 1091.864,
   "auc_obs": 555.556,
   "cmax_pred": 350.677,
   "cmax_obs": 129.87,
   "abs_error_cl": 0.293441,
   "abs_error_vd": 0.431398,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.2464,
   "pc": [
    -0.3004,
    0.2207,
    0.1203
   ]
  },
  {
   "inchikey": "FJIKWRGCXUCUIG-UHFFFAOYSA-N",
   "name": "Lormetazepam",
   "smiles": "CN1C(=O)C(O)N=C(c2ccccc2Cl)c2cc(Cl)ccc21",
   "cl_pred_log10": -0.820259,
   "cl_obs_log10": -0.619789,
   "vd_pred_log10": 0.04199,
   "vd_obs_log10": 0.20412,
   "spread_cl": 0.473003,
   "spread_vd": 0.446184,
   "auc_pred": 6610.869,
   "auc_obs": 4166.667,
   "cmax_pred": 907.842,
   "cmax_obs": 625.0,
   "abs_error_cl": 0.20047,
   "abs_error_vd": 0.16213,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.463,
   "pc": [
    -0.2753,
    0.2038,
    -0.896
   ]
  },
  {
   "inchikey": "FPCCSQOGAWCVBH-UHFFFAOYSA-N",
   "name": "Ketanserin",
   "smiles": "O=C(c1ccc(F)cc1)C1CCN(CCn2c(=O)[nH]c3ccccc3c2=O)CC1",
   "cl_pred_log10": -0.466241,
   "cl_obs_log10": -0.395774,
   "vd_pred_log10": 0.352506,
   "vd_obs_log10": 0.591065,
   "spread_cl": 0.654096,
   "spread_vd": 0.546424,
   "auc_pred": 2925.777,
   "auc_obs": 2487.562,
   "cmax_pred": 444.114,
   "cmax_obs": 256.41,
   "abs_error_cl": 0.070467,
   "abs_error_vd": 0.238559,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.3973,
   "pc": [
    -0.1675,
    0.0114,
    -0.2021
   ]
  },
  {
   "inchikey": "FXQIIDINBDJDKL-SNVBAGLBSA-N",
   "name": null,
   "smiles": "NC[C@H]1OB(O)c2c(OCCCO)cccc21",
   "cl_pred_log10": -0.45739,
   "cl_obs_log10": -0.609065,
   "vd_pred_log10": 0.010121,
   "vd_obs_log10": 0.374748,
   "spread_cl": 0.587405,
   "spread_vd": 0.4853,
   "auc_pred": 2866.752,
   "auc_obs": 4065.041,
   "cmax_pred": 976.966,
   "cmax_obs": 421.941,
   "abs_error_cl": 0.151675,
   "abs_error_vd": 0.364628,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.2353,
   "pc": [
    0.0682,
    0.105,
    0.2371
   ]
  },
  {
   "inchikey": "GDLIGKIOYRNHDA-UHFFFAOYSA-N",
   "name": "Clomipramine",
   "smiles": "CN(C)CCCN1c2ccccc2CCc2ccc(Cl)cc21",
   "cl_pred_log10": -0.169276,
   "cl_obs_log10": -0.308035,
   "vd_pred_log10": 1.080514,
   "vd_obs_log10": 1.113943,
   "spread_cl": 0.310834,
   "spread_vd": 0.321529,
   "auc_pred": 1476.645,
   "auc_obs": 2032.52,
   "cmax_pred": 83.078,
   "cmax_obs": 76.923,
   "abs_error_cl": 0.138759,
   "abs_error_vd": 0.033429,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.617,
   "pc": [
    -0.625,
    0.3086,
    -0.4814
   ]
  },
  {
   "inchikey": "GJPICJJJRGTNOD-UHFFFAOYSA-N",
   "name": "Bosentan",
   "smiles": "COc1ccccc1Oc1c(NS(=O)(=O)c2ccc(C(C)(C)C)cc2)nc(-c2ncccn2)nc1OCCO",
   "cl_pred_log10": -1.191454,
   "cl_obs_log10": -0.899629,
   "vd_pred_log10": 0.124163,
   "vd_obs_log10": -0.537602,
   "spread_cl": 0.599558,
   "spread_vd": 0.728893,
   "auc_pred": 15540.11,
   "auc_obs": 7936.508,
   "cmax_pred": 751.34,
   "cmax_obs": 3448.276,
   "abs_error_cl": 0.291825,
   "abs_error_vd": 0.661765,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.253,
   "pc": [
    -0.0394,
    -0.0167,
    -0.1088
   ]
  },
  {
   "inchikey": "GJSURZIOUXUGAL-UHFFFAOYSA-N",
   "name": "Clonidine",
   "smiles": "Clc1cccc(Cl)c1NC1=NCCN1",
   "cl_pred_log10": -0.322176,
   "cl_obs_log10": -0.619789,
   "vd_pred_log10": 0.247304,
   "vd_obs_log10": 0.518514,
   "spread_cl": 0.358248,
   "spread_vd": 0.382569,
   "auc_pred": 2099.789,
   "auc_obs": 4166.667,
   "cmax_pred": 565.844,
   "cmax_obs": 303.03,
   "abs_error_cl": 0.297613,
   "abs_error_vd": 0.27121,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.5854,
   "pc": [
    -0.4338,
    0.1883,
    -0.308
   ]
  },
  {
   "inchikey": "GNJCUHZOSOYIEC-XWHMVRNHSA-N",
   "name": null,
   "smiles": "CN1CC[C@]23c4c5ccc(O)c4O[C@H]2[C@@H](O[C@@H]2OC(C(=O)O)[C@@H](O)[C@H](O)[C@H]2O)C=C[C@H]3[C@H]1C5",
   "cl_pred_log10": -0.363266,
   "cl_obs_log10": -0.879426,
   "vd_pred_log10": -0.243838,
   "vd_obs_log10": -0.920819,
   "spread_cl": 0.77659,
   "spread_vd": 0.590172,
   "auc_pred": 2308.159,
   "auc_obs": 7575.758,
   "cmax_pred": 1753.226,
   "cmax_obs": 8333.333,
   "abs_error_cl": 0.51616,
   "abs_error_vd": 0.676981,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.6176,
   "pc": [
    0.4511,
    0.2574,
    0.2219
   ]
  },
  {
   "inchikey": "GTEPPJFJSNSNIH-JOCHJYFZSA-N",
   "name": null,
   "smiles": "CC(=O)N(CC[C@@](CCN1CCCCC1)(C(N)=O)c1ccccc1Cl)C(C)C",
   "cl_pred_log10": -0.746813,
   "cl_obs_log10": -0.487049,
   "vd_pred_log10": 0.392988,
   "vd_obs_log10": 0.414973,
   "spread_cl": 0.576051,
   "spread_vd": 0.571519,
   "auc_pred": 5582.303,
   "auc_obs": 3069.368,
   "cmax_pred": 404.587,
   "cmax_obs": 384.615,
   "abs_error_cl": 0.259764,
   "abs_error_vd": 0.021985,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.3108,
   "pc": [
    -0.2661,
    0.0729,
    -0.1429
   ]
  },
  {
   "inchikey": "HBOMLICNUCNMMY-XLPZGREQSA-N",
   "name": "Zidovudine",
   "smiles": "Cc1cn([C@H]2C[C@H](N=[N+]=[N-])[C@@H](CO)O2)c(=O)[nH]c1=O",
   "cl_pred_log10": -0.539393,
   "cl_obs_log10": 0.176091,
   "vd_pred_log10": -0.002987,
   "vd_obs_log10": 0.255273,
   "spread_cl": 0.536283,
   "spread_vd": 0.378975,
   "auc_pred": 3462.525,
   "auc_obs": 666.667,
   "cmax_pred": 1006.902,
   "cmax_obs": 555.556,
   "abs_error_cl": 0.715484,
   "abs_error_vd": 0.25826,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.4643,
   "pc": [
    0.2002,
    -0.0606,
    0.2375
   ]
  },
  {
   "inchikey": "HCYAFALTSJYZDH-UHFFFAOYSA-N",
   "name": "Desipramine",
   "smiles": "CNCCCN1c2ccccc2CCc2ccccc21",
   "cl_pred_log10": -0.178132,
   "cl_obs_log10": -0.180456,
   "vd_pred_log10": 1.097902,
   "vd_obs_log10": 1.176091,
   "spread_cl": 0.222609,
   "spread_vd": 0.450193,
   "auc_pred": 1507.065,
   "auc_obs": 1515.152,
   "cmax_pred": 79.818,
   "cmax_obs": 66.667,
   "abs_error_cl": 0.002324,
   "abs_error_vd": 0.07819,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.4146,
   "pc": [
    -0.4252,
    0.1159,
    -0.1633
   ]
  },
  {
   "inchikey": "HPMRFMKYPGXPEP-UHFFFAOYSA-N",
   "name": "Idazoxan",
   "smiles": "c1ccc2c(c1)OCC(C1=NCCN1)O2",
   "cl_pred_log10": -0.292637,
   "cl_obs_log10": -0.221849,
   "vd_pred_log10": 0.158053,
   "vd_obs_log10": 0.518514,
   "spread_cl": 0.338989,
   "spread_vd": 0.34631,
   "auc_pred": 1961.722,
   "auc_obs": 1666.667,
   "cmax_pred": 694.94,
   "cmax_obs": 303.03,
   "abs_error_cl": 0.070789,
   "abs_error_vd": 0.360461,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.4091,
   "pc": [
    -0.3027,
    0.161,
    -0.2143
   ]
  },
  {
   "inchikey": "HTIQEAQVCYTUBX-UHFFFAOYSA-N",
   "name": "Amlodipine",
   "smiles": "CCOC(=O)C1=C(COCCN)NC(C)=C(C(=O)OC)C1c1ccccc1Cl",
   "cl_pred_log10": -0.728188,
   "cl_obs_log10": -0.376751,
   "vd_pred_log10": 0.180833,
   "vd_obs_log10": 1.230449,
   "spread_cl": 0.652136,
   "spread_vd": 0.530915,
   "auc_pred": 5347.952,
   "auc_obs": 2380.952,
   "cmax_pred": 659.427,
   "cmax_obs": 58.824,
   "abs_error_cl": 0.351437,
   "abs_error_vd": 1.049616,
   "covered_auc": true,
   "covered_cmax": false,
   "nn_tanimoto_train": 0.3611,
   "pc": [
    -0.054,
    0.0882,
    0.3354
   ]
  },
  {
   "inchikey": "HVFLCNVBZFFHBT-LRHAYUFXSA-N",
   "name": null,
   "smiles": "CON=C(C(=O)NC1C(=O)N2C(C(=O)[O-])=C(C[N+]3(C)CCCC3)CS[C@H]12)c1csc(N)n1",
   "cl_pred_log10": -0.786941,
   "cl_obs_log10": -0.879426,
   "vd_pred_log10": -0.651464,
   "vd_obs_log10": -0.552842,
   "spread_cl": 0.484525,
   "spread_vd": 0.179619,
   "auc_pred": 6122.677,
   "auc_obs": 7575.758,
   "cmax_pred": 4481.918,
   "cmax_obs": 3571.429,
   "abs_error_cl": 0.092485,
   "abs_error_vd": 0.098622,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.6629,
   "pc": [
    0.6891,
    -1.0,
    -0.1907
   ]
  },
  {
   "inchikey": "HYIMSNHJOBLJNT-UHFFFAOYSA-N",
   "name": "Nifedipine",
   "smiles": "COC(=O)C1=C(C)NC(C)=C(C(=O)OC)C1c1ccccc1[N+](=O)[O-]",
   "cl_pred_log10": -0.407765,
   "cl_obs_log10": -0.358526,
   "vd_pred_log10": -0.196454,
   "vd_obs_log10": -0.102373,
   "spread_cl": 0.588317,
   "spread_vd": 0.510523,
   "auc_pred": 2557.199,
   "auc_obs": 2283.105,
   "cmax_pred": 1572.005,
   "cmax_obs": 1265.823,
   "abs_error_cl": 0.049239,
   "abs_error_vd": 0.094081,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.4483,
   "pc": [
    0.0187,
    -0.0295,
    0.281
   ]
  },
  {
   "inchikey": "HZZVJAQRINQKSD-SVVJFQMGSA-N",
   "name": null,
   "smiles": "O=C(O)C1/C(=C/CO)O[C@@H]2CC(=O)N12",
   "cl_pred_log10": -0.750923,
   "cl_obs_log10": -0.730487,
   "vd_pred_log10": -0.272198,
   "vd_obs_log10": -0.657577,
   "spread_cl": 0.406513,
   "spread_vd": 0.45908,
   "auc_pred": 5635.371,
   "auc_obs": 5376.344,
   "cmax_pred": 1871.534,
   "cmax_obs": 4545.455,
   "abs_error_cl": 0.020435,
   "abs_error_vd": 0.385379,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.2419,
   "pc": [
    0.1248,
    -0.1247,
    0.1896
   ]
  },
  {
   "inchikey": "IIDJRNMFWXDHID-UHFFFAOYSA-N",
   "name": "Risedronic acid (Risedronate)",
   "smiles": "O=P(O)(O)C(O)(Cc1cccnc1)P(=O)(O)O",
   "cl_pred_log10": -0.511338,
   "cl_obs_log10": -1.045757,
   "vd_pred_log10": -0.313172,
   "vd_obs_log10": 0.799341,
   "spread_cl": 0.46319,
   "spread_vd": 0.390548,
   "auc_pred": 3245.918,
   "auc_obs": 11111.111,
   "cmax_pred": 2056.707,
   "cmax_obs": 158.73,
   "abs_error_cl": 0.53442,
   "abs_error_vd": 1.112513,
   "covered_auc": true,
   "covered_cmax": false,
   "nn_tanimoto_train": 0.3056,
   "pc": [
    -0.2925,
    -0.0196,
    0.0679
   ]
  },
  {
   "inchikey": "IKBKZGMPCYNSLU-UHFFFAOYSA-N",
   "name": null,
   "smiles": "CCCCCNC(=N)NN=Cc1c[nH]c2ccc(OC)cc12",
   "cl_pred_log10": -0.272815,
   "cl_obs_log10": 0.033424,
   "vd_pred_log10": 0.184138,
   "vd_obs_log10": 0.724276,
   "spread_cl": 0.510727,
   "spread_vd": 0.481652,
   "auc_pred": 1874.196,
   "auc_obs": 925.926,
   "cmax_pred": 654.428,
   "cmax_obs": 188.679,
   "abs_error_cl": 0.306239,
   "abs_error_vd": 0.540138,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.2586,
   "pc": [
    -0.2167,
    0.0556,
    0.4786
   ]
  },
  {
   "inchikey": "IMVWGCIUSSJUAA-VIZOYTHASA-N",
   "name": null,
   "smiles": "O=c1[nH]c(O)cn1/N=C/c1ccc(-c2ccc([N+](=O)[O-])cc2)o1",
   "cl_pred_log10": -0.427977,
   "cl_obs_log10": -1.58838,
   "vd_pred_log10": -0.209245,
   "vd_obs_log10": -0.431798,
   "spread_cl": 0.364504,
   "spread_vd": 0.51062,
   "auc_pred": 2679.023,
   "auc_obs": 38759.69,
   "cmax_pred": 1618.992,
   "cmax_obs": 2702.703,
   "abs_error_cl": 1.160404,
   "abs_error_vd": 0.222553,
   "covered_auc": false,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.6863,
   "pc": [
    -0.0672,
    -0.0052,
    -0.0366
   ]
  },
  {
   "inchikey": "IUJDSEJGGMCXSG-UHFFFAOYSA-N",
   "name": "Thiopental",
   "smiles": "CCCC(C)C1(CC)C(=O)NC(=S)NC1=O",
   "cl_pred_log10": -1.022934,
   "cl_obs_log10": -0.308035,
   "vd_pred_log10": 0.033684,
   "vd_obs_log10": 0.079181,
   "spread_cl": 0.630464,
   "spread_vd": 0.39218,
   "auc_pred": 10542.262,
   "auc_obs": 2032.52,
   "cmax_pred": 925.37,
   "cmax_obs": 833.333,
   "abs_error_cl": 0.714899,
   "abs_error_vd": 0.045497,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.7333,
   "pc": [
    -0.1305,
    0.1074,
    0.3311
   ]
  },
  {
   "inchikey": "IVBHGBMCVLDMKU-FMWHZOFXSA-N",
   "name": null,
   "smiles": "CCN1CCN(C(=O)NC(C(=O)NC2C(=O)N3C(C(=O)O)C(C)(C)S[C@H]23)c2ccccc2)C(=O)C1=O",
   "cl_pred_log10": -0.636795,
   "cl_obs_log10": -0.619789,
   "vd_pred_log10": -0.694055,
   "vd_obs_log10": -0.568636,
   "spread_cl": 0.51167,
   "spread_vd": 0.202098,
   "auc_pred": 4333.065,
   "auc_obs": 4166.667,
   "cmax_pred": 4943.728,
   "cmax_obs": 3703.704,
   "abs_error_cl": 0.017006,
   "abs_error_vd": 0.125418,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.7727,
   "pc": [
    0.3163,
    -0.3046,
    -0.167
   ]
  },
  {
   "inchikey": "IVVNZDGDKPTYHK-SNVBAGLBSA-N",
   "name": "Pinacidil",
   "smiles": "C[C@@H](N/C(=N\\c1ccncc1)NC#N)C(C)(C)C",
   "cl_pred_log10": -0.391412,
   "cl_obs_log10": -0.4675,
   "vd_pred_log10": 0.150951,
   "vd_obs_log10": 0.041393,
   "spread_cl": 0.548289,
   "spread_vd": 0.419409,
   "auc_pred": 2462.701,
   "auc_obs": 2934.272,
   "cmax_pred": 706.397,
   "cmax_obs": 909.091,
   "abs_error_cl": 0.076089,
   "abs_error_vd": 0.109559,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.2069,
   "pc": [
    -0.2753,
    -0.1069,
    0.2265
   ]
  },
  {
   "inchikey": "IWIVCNVLSKNJJS-OTOKDRCRSA-N",
   "name": null,
   "smiles": "CON=C(C(=O)NC1C(=O)N2C(C(=O)[O-])=C(C[n+]3ccc(-c4cnco4)cc3)CS[C@H]12)c1csc(N)n1",
   "cl_pred_log10": -0.733161,
   "cl_obs_log10": -0.976336,
   "vd_pred_log10": -0.676374,
   "vd_obs_log10": -0.657577,
   "spread_cl": 0.447192,
   "spread_vd": 0.243412,
   "auc_pred": 5409.543,
   "auc_obs": 9469.697,
   "cmax_pred": 4746.51,
   "cmax_obs": 4545.455,
   "abs_error_cl": 0.243175,
   "abs_error_vd": 0.018797,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.6495,
   "pc": [
    0.7705,
    -1.0,
    -0.404
   ]
  },
  {
   "inchikey": "JHKCCDZKVDAGJH-SLHNCBLASA-N",
   "name": null,
   "smiles": "C#C[C@]1(OS(=O)(=O)O)CC[C@H]2[C@@H]3CCc4cc(O)ccc4[C@H]3CC[C@@]21C",
   "cl_pred_log10": -0.718771,
   "cl_obs_log10": -1.107905,
   "vd_pred_log10": -0.18349,
   "vd_obs_log10": -0.21467,
   "spread_cl": 0.586559,
   "spread_vd": 0.609392,
   "auc_pred": 5233.243,
   "auc_obs": 12820.513,
   "cmax_pred": 1525.772,
   "cmax_obs": 1639.344,
   "abs_error_cl": 0.389134,
   "abs_error_vd": 0.031181,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.2875,
   "pc": [
    -0.1322,
    0.4622,
    0.5825
   ]
  },
  {
   "inchikey": "JQXXHWHPUNPDRT-RIDGECIJSA-N",
   "name": null,
   "smiles": "CO[C@H]1/C=C/O[C@@]2(C)Oc3c(C)c(O)c4c(O)c(c(/C=N/N5CCN(C)CC5)c(O)c4c3C2=O)NC(=O)C(C)=CC=CC(C)[C@H](O)[C@@H](C)[C@@H](O)[C@@H](C)[C@H](OC(C)=O)[C@@H]1C",
   "cl_pred_log10": -0.529785,
   "cl_obs_log10": -0.677781,
   "vd_pred_log10": 0.654409,
   "vd_obs_log10": -0.013228,
   "spread_cl": 0.463451,
   "spread_vd": 0.575539,
   "auc_pred": 3386.765,
   "auc_obs": 4761.905,
   "cmax_pred": 221.611,
   "cmax_obs": 1030.928,
   "abs_error_cl": 0.147996,
   "abs_error_vd": 0.667637,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.5118,
   "pc": [
    0.5423,
    0.1188,
    0.2349
   ]
  },
  {
   "inchikey": "JSWZEAMFRNKZNL-UHFFFAOYSA-N",
   "name": "Alosetron",
   "smiles": "Cc1[nH]cnc1CN1CCc2c(c3ccccc3n2C)C1=O",
   "cl_pred_log10": -0.496664,
   "cl_obs_log10": -0.282329,
   "vd_pred_log10": 0.327198,
   "vd_obs_log10": 0.041393,
   "spread_cl": 0.457486,
   "spread_vd": 0.45746,
   "auc_pred": 3138.078,
   "auc_obs": 1915.709,
   "cmax_pred": 470.763,
   "cmax_obs": 909.091,
   "abs_error_cl": 0.214334,
   "abs_error_vd": 0.285805,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.403,
   "pc": [
    -0.3058,
    0.0055,
    -0.396
   ]
  },
  {
   "inchikey": "JTEGQNOMFQHVDC-NKWVEPMBSA-N",
   "name": "Lamivudine",
   "smiles": "Nc1ccn([C@@H]2CS[C@H](CO)O2)c(=O)n1",
   "cl_pred_log10": -0.600665,
   "cl_obs_log10": -0.540608,
   "vd_pred_log10": -0.032104,
   "vd_obs_log10": 0.113943,
   "spread_cl": 0.360245,
   "spread_vd": 0.187789,
   "auc_pred": 3987.168,
   "auc_obs": 3472.222,
   "cmax_pred": 1076.723,
   "cmax_obs": 769.231,
   "abs_error_cl": 0.060057,
   "abs_error_vd": 0.146047,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.6042,
   "pc": [
    0.0982,
    -0.2722,
    -0.0421
   ]
  },
  {
   "inchikey": "JUQLTPCYUFPYKE-UHFFFAOYSA-N",
   "name": "Ritanserin",
   "smiles": "Cc1nc2sccn2c(=O)c1CCN1CCC(=C(c2ccc(F)cc2)c2ccc(F)cc2)CC1",
   "cl_pred_log10": -0.413834,
   "cl_obs_log10": -1.514279,
   "vd_pred_log10": 0.660129,
   "vd_obs_log10": 0.149219,
   "spread_cl": 0.521601,
   "spread_vd": 0.516665,
   "auc_pred": 2593.186,
   "auc_obs": 32679.739,
   "cmax_pred": 218.711,
   "cmax_obs": 709.22,
   "abs_error_cl": 1.100445,
   "abs_error_vd": 0.51091,
   "covered_auc": false,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.3088,
   "pc": [
    -0.0627,
    -0.2073,
    -0.3311
   ]
  },
  {
   "inchikey": "JUVHVMCKLDZLGN-UHFFFAOYSA-N",
   "name": null,
   "smiles": "CON=C(C(=O)NC1C(=O)N2C(C(=O)[O-])=C(C[N+]34CCC(C(N)=O)(CC3)CC4)CSC12)c1nsc(N)n1",
   "cl_pred_log10": -0.912263,
   "cl_obs_log10": -0.9914,
   "vd_pred_log10": -0.589805,
   "vd_obs_log10": -0.568636,
   "spread_cl": 0.539734,
   "spread_vd": 0.329978,
   "auc_pred": 8170.769,
   "auc_obs": 9803.922,
   "cmax_pred": 3888.702,
   "cmax_obs": 3703.704,
   "abs_error_cl": 0.079137,
   "abs_error_vd": 0.021168,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.4706,
   "pc": [
    0.6075,
    -1.0,
    -0.0068
   ]
  },
  {
   "inchikey": "JVLBPIPGETUEET-BKDZPPKTSA-N",
   "name": null,
   "smiles": "C[N+]1(CC2CC2)CC[C@]23c4c5ccc([O-])c4OC2C(=O)CC[C@@]3(O)[C@H]1C5",
   "cl_pred_log10": -0.477634,
   "cl_obs_log10": 0.120574,
   "vd_pred_log10": 0.232098,
   "vd_obs_log10": 0.414973,
   "spread_cl": 0.55019,
   "spread_vd": 0.466076,
   "auc_pred": 3003.547,
   "auc_obs": 757.576,
   "cmax_pred": 586.006,
   "cmax_obs": 384.615,
   "abs_error_cl": 0.598208,
   "abs_error_vd": 0.182875,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.4267,
   "pc": [
    0.1231,
    0.0979,
    0.4489
   ]
  },
  {
   "inchikey": "JZQKKSLKJUAGIC-UHFFFAOYSA-N",
   "name": "Pindolol",
   "smiles": "CC(C)NCC(O)COc1cccc2[nH]ccc12",
   "cl_pred_log10": -0.23273,
   "cl_obs_log10": -0.335358,
   "vd_pred_log10": 0.427963,
   "vd_obs_log10": 0.079181,
   "spread_cl": 0.319015,
   "spread_vd": 0.520967,
   "auc_pred": 1708.954,
   "auc_obs": 2164.502,
   "cmax_pred": 373.282,
   "cmax_obs": 833.333,
   "abs_error_cl": 0.102628,
   "abs_error_vd": 0.348782,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.6444,
   "pc": [
    -0.2029,
    0.0851,
    0.3915
   ]
  },
  {
   "inchikey": "KJONHKAYOJNZEC-UHFFFAOYSA-N",
   "name": "Nitrazepam",
   "smiles": "O=C1CN=C(c2ccccc2)c2cc([N+](=O)[O-])ccc2N1",
   "cl_pred_log10": -0.796434,
   "cl_obs_log10": -1.28735,
   "vd_pred_log10": -0.148033,
   "vd_obs_log10": 0.230449,
   "spread_cl": 0.540463,
   "spread_vd": 0.464047,
   "auc_pred": 6257.972,
   "auc_obs": 19379.845,
   "cmax_pred": 1406.154,
   "cmax_obs": 588.235,
   "abs_error_cl": 0.490917,
   "abs_error_vd": 0.378482,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.4545,
   "pc": [
    -0.4439,
    0.2369,
    -0.9121
   ]
  },
  {
   "inchikey": "KPBZROQVTHLCDU-UHFFFAOYSA-N",
   "name": "Clevidipine",
   "smiles": "CCCC(=O)OCOC(=O)C1=C(C)NC(C)=C(C(=O)OC)C1c1cccc(Cl)c1Cl",
   "cl_pred_log10": -0.517079,
   "cl_obs_log10": 0.93044,
   "vd_pred_log10": 0.301584,
   "vd_obs_log10": -0.236572,
   "spread_cl": 0.581276,
   "spread_vd": 0.613092,
   "auc_pred": 3289.113,
   "auc_obs": 117.371,
   "cmax_pred": 499.362,
   "cmax_obs": 1724.138,
   "abs_error_cl": 1.447518,
   "abs_error_vd": 0.538156,
   "covered_auc": false,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.3971,
   "pc": [
    0.0505,
    0.0733,
    0.3865
   ]
  },
  {
   "inchikey": "KQKPFRSPSRPDEB-UHFFFAOYSA-N",
   "name": "Sumatriptan",
   "smiles": "CNS(=O)(=O)Cc1ccc2[nH]cc(CCN(C)C)c2c1",
   "cl_pred_log10": -0.447791,
   "cl_obs_log10": 0.056905,
   "vd_pred_log10": 0.054637,
   "vd_obs_log10": 0.230449,
   "spread_cl": 0.439956,
   "spread_vd": 0.445292,
   "auc_pred": 2804.081,
   "auc_obs": 877.193,
   "cmax_pred": 881.785,
   "cmax_obs": 588.235,
   "abs_error_cl": 0.504695,
   "abs_error_vd": 0.175812,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.5179,
   "pc": [
    -0.3838,
    0.0759,
    0.1812
   ]
  },
  {
   "inchikey": "KTEIFNKAUNYNJU-GFCCVEGCSA-N",
   "name": "Crizotinib",
   "smiles": "C[C@@H](Oc1cc(-c2cnn(C3CCNCC3)c2)cnc1N)c1c(Cl)ccc(F)c1Cl",
   "cl_pred_log10": -0.686181,
   "cl_obs_log10": -0.232844,
   "vd_pred_log10": 0.443958,
   "vd_obs_log10": 1.345374,
   "spread_cl": 0.666304,
   "spread_vd": 0.552046,
   "auc_pred": 4854.908,
   "auc_obs": 1709.402,
   "cmax_pred": 359.784,
   "cmax_obs": 45.147,
   "abs_error_cl": 0.453337,
   "abs_error_vd": 0.901416,
   "covered_auc": true,
   "covered_cmax": false,
   "nn_tanimoto_train": 0.2048,
   "pc": [
    -0.2061,
    -0.0099,
    -0.1367
   ]
  },
  {
   "inchikey": "KYYIDSXMWOZKMP-OAHLLOKOSA-N",
   "name": null,
   "smiles": "CN(C)C[C@H](c1ccc(O)cc1)C1(O)CCCCC1",
   "cl_pred_log10": 0.03295,
   "cl_obs_log10": -0.531653,
   "vd_pred_log10": 0.429622,
   "vd_obs_log10": 0.544068,
   "spread_cl": 0.403394,
   "spread_vd": 0.362255,
   "auc_pred": 926.938,
   "auc_obs": 3401.361,
   "cmax_pred": 371.859,
   "cmax_obs": 285.714,
   "abs_error_cl": 0.564602,
   "abs_error_vd": 0.114446,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.3333,
   "pc": [
    -0.1388,
    0.1987,
    0.3563
   ]
  },
  {
   "inchikey": "LBHIOVVIQHSOQN-UHFFFAOYSA-N",
   "name": "Nicorandil",
   "smiles": "O=C(NCCO[N+](=O)[O-])c1cccnc1",
   "cl_pred_log10": -0.422847,
   "cl_obs_log10": -0.272459,
   "vd_pred_log10": -0.218941,
   "vd_obs_log10": 0.146128,
   "spread_cl": 0.442208,
   "spread_vd": 0.357886,
   "auc_pred": 2647.565,
   "auc_obs": 1872.659,
   "cmax_pred": 1655.546,
   "cmax_obs": 714.286,
   "abs_error_cl": 0.150388,
   "abs_error_vd": 0.365069,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.3556,
   "pc": [
    -0.2113,
    -0.1594,
    0.0888
   ]
  },
  {
   "inchikey": "LDCYZAJDBXYCGN-UHFFFAOYSA-N",
   "name": null,
   "smiles": "NC(Cc1c[nH]c2ccc(O)cc12)C(=O)O",
   "cl_pred_log10": -0.380885,
   "cl_obs_log10": -0.98632,
   "vd_pred_log10": -0.263386,
   "vd_obs_log10": -0.09691,
   "spread_cl": 0.49267,
   "spread_vd": 0.434217,
   "auc_pred": 2403.725,
   "auc_obs": 9689.922,
   "cmax_pred": 1833.944,
   "cmax_obs": 1250.0,
   "abs_error_cl": 0.605435,
   "abs_error_vd": 0.166476,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.4091,
   "pc": [
    -0.1993,
    0.0632,
    0.2085
   ]
  },
  {
   "inchikey": "LIRYPHYGHXZJBZ-UHFFFAOYSA-N",
   "name": "Trametinib",
   "smiles": "CC(=O)Nc1cccc(-n2c(=O)n(C3CC3)c(=O)c3c(Nc4ccc(I)cc4F)n(C)c(=O)c(C)c32)c1",
   "cl_pred_log10": -0.692255,
   "cl_obs_log10": -1.318759,
   "vd_pred_log10": 0.295303,
   "vd_obs_log10": 1.144263,
   "spread_cl": 0.688551,
   "spread_vd": 0.667316,
   "auc_pred": 4923.29,
   "auc_obs": 20833.333,
   "cmax_pred": 506.637,
   "cmax_obs": 71.736,
   "abs_error_cl": 0.626503,
   "abs_error_vd": 0.848959,
   "covered_auc": true,
   "covered_cmax": false,
   "nn_tanimoto_train": 0.2812,
   "pc": [
    -0.0966,
    0.0237,
    -0.0889
   ]
  },
  {
   "inchikey": "LNEPOXFFQSENCJ-UHFFFAOYSA-N",
   "name": "Haloperidol",
   "smiles": "O=C(CCCN1CCC(O)(c2ccc(Cl)cc2)CC1)c1ccc(F)cc1",
   "cl_pred_log10": -0.478918,
   "cl_obs_log10": -0.329754,
   "vd_pred_log10": 0.643884,
   "vd_obs_log10": 1.230449,
   "spread_cl": 0.543052,
   "spread_vd": 0.502356,
   "auc_pred": 3012.435,
   "auc_obs": 2136.752,
   "cmax_pred": 227.047,
   "cmax_obs": 58.824,
   "abs_error_cl": 0.149164,
   "abs_error_vd": 0.586565,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.549,
   "pc": [
    -0.1878,
    0.0847,
    -0.1816
   ]
  },
  {
   "inchikey": "LNZMRLHZGOBKAN-UHFFFAOYSA-N",
   "name": "Cefpimizole",
   "smiles": "O=C(O)C1=C(C[n+]2ccc(CCS(=O)(=O)[O-])cc2)CSC2C(NC(=O)C(NC(=O)c3[nH]cnc3C(=O)O)c3ccccc3)C(=O)N12",
   "cl_pred_log10": -0.919299,
   "cl_obs_log10": -0.9914,
   "vd_pred_log10": -0.689829,
   "vd_obs_log10": -0.677781,
   "spread_cl": 0.560265,
   "spread_vd": 0.258299,
   "auc_pred": 8304.228,
   "auc_obs": 9803.922,
   "cmax_pred": 4895.864,
   "cmax_obs": 4761.905,
   "abs_error_cl": 0.072101,
   "abs_error_vd": 0.012049,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.4646,
   "pc": [
    0.2347,
    -1.0,
    -0.4095
   ]
  },
  {
   "inchikey": "LWRDQHOZTAOILO-UHFFFAOYSA-N",
   "name": null,
   "smiles": "O=P(O)(O)C(NC1CCCCCC1)P(=O)(O)O",
   "cl_pred_log10": -0.77896,
   "cl_obs_log10": -0.887395,
   "vd_pred_log10": -0.307426,
   "vd_obs_log10": -0.619789,
   "spread_cl": 0.442345,
   "spread_vd": 0.418911,
   "auc_pred": 6011.189,
   "auc_obs": 7716.049,
   "cmax_pred": 2029.673,
   "cmax_obs": 4166.667,
   "abs_error_cl": 0.108435,
   "abs_error_vd": 0.312363,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.2143,
   "pc": [
    -0.1545,
    -0.0352,
    0.5383
   ]
  },
  {
   "inchikey": "LXNHXLLTXMVWPM-UHFFFAOYSA-N",
   "name": "Metadoxine",
   "smiles": "Cc1ncc(CO)c(CO)c1O",
   "cl_pred_log10": -0.16637,
   "cl_obs_log10": -0.324222,
   "vd_pred_log10": -0.034589,
   "vd_obs_log10": -0.180456,
   "spread_cl": 0.444124,
   "spread_vd": 0.386862,
   "auc_pred": 1466.797,
   "auc_obs": 2109.705,
   "cmax_pred": 1082.902,
   "cmax_obs": 1515.152,
   "abs_error_cl": 0.157852,
   "abs_error_vd": 0.145867,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.2391,
   "pc": [
    -0.1752,
    0.0021,
    0.1596
   ]
  },
  {
   "inchikey": "LZPZPHGJDAGEJZ-AKAIJSEGSA-N",
   "name": "Regadenoson",
   "smiles": "CNC(=O)c1cnn(-c2nc(N)c3ncn([C@@H]4O[C@H](CO)[C@@H](O)[C@H]4O)c3n2)c1",
   "cl_pred_log10": -0.447697,
   "cl_obs_log10": -0.358526,
   "vd_pred_log10": 0.082359,
   "vd_obs_log10": -0.026872,
   "spread_cl": 0.528094,
   "spread_vd": 0.519188,
   "auc_pred": 2803.474,
   "auc_obs": 2283.105,
   "cmax_pred": 827.259,
   "cmax_obs": 1063.83,
   "abs_error_cl": 0.089171,
   "abs_error_vd": 0.109231,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.5303,
   "pc": [
    0.2072,
    -0.3518,
    0.3819
   ]
  },
  {
   "inchikey": "MLYYVTUWGNIJIB-FFFFSGIJSA-N",
   "name": null,
   "smiles": "Cc1nnc(SCC2=C(C(=O)O)N3C(=O)C(NC(=O)Cn4cnnn4)[C@H]3SC2)s1",
   "cl_pred_log10": -1.165825,
   "cl_obs_log10": -1.272459,
   "vd_pred_log10": -0.74759,
   "vd_obs_log10": -0.920819,
   "spread_cl": 0.4381,
   "spread_vd": 0.218636,
   "auc_pred": 14649.565,
   "auc_obs": 18726.592,
   "cmax_pred": 5592.29,
   "cmax_obs": 8333.333,
   "abs_error_cl": 0.106634,
   "abs_error_vd": 0.173229,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.7297,
   "pc": [
    0.4103,
    -1.0,
    -0.1348
   ]
  },
  {
   "inchikey": "MOYKHGMNXAOIAT-JGWLITMVSA-N",
   "name": "Isosorbide dinitrate",
   "smiles": "O=[N+]([O-])O[C@H]1CO[C@H]2[C@@H]1OC[C@H]2O[N+](=O)[O-]",
   "cl_pred_log10": -0.734761,
   "cl_obs_log10": 0.269513,
   "vd_pred_log10": -0.228803,
   "vd_obs_log10": 0.278754,
   "spread_cl": 0.449763,
   "spread_vd": 0.37056,
   "auc_pred": 5429.512,
   "auc_obs": 537.634,
   "cmax_pred": 1693.57,
   "cmax_obs": 526.316,
   "abs_error_cl": 1.004274,
   "abs_error_vd": 0.507557,
   "covered_auc": false,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.175,
   "pc": [
    -0.0509,
    0.0301,
    0.3294
   ]
  },
  {
   "inchikey": "MQJKPEGWNLWLTK-UHFFFAOYSA-N",
   "name": "Dapsone",
   "smiles": "Nc1ccc(S(=O)(=O)c2ccc(N)cc2)cc1",
   "cl_pred_log10": -0.923091,
   "cl_obs_log10": -1.540608,
   "vd_pred_log10": -0.257652,
   "vd_obs_log10": -0.080922,
   "spread_cl": 0.477196,
   "spread_vd": 0.50101,
   "auc_pred": 8377.057,
   "auc_obs": 34722.222,
   "cmax_pred": 1809.888,
   "cmax_obs": 1204.819,
   "abs_error_cl": 0.617516,
   "abs_error_vd": 0.17673,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.3611,
   "pc": [
    -0.2284,
    0.0068,
    0.0526
   ]
  },
  {
   "inchikey": "MQTOSJVFKKJCRP-PVFNQHCDSA-N",
   "name": null,
   "smiles": "CC[C@H]1OC(=O)C(C)[C@@H](O[C@H]2C[C@@](C)(OC)[C@@H](O)[C@H](C)O2)[C@H](C)[C@@H](O[C@@H]2O[C@H](C)C[C@H](N(C)C)[C@H]2O)[C@](C)(O)C[C@@H](C)CN(C)[C@H](C)[C@@H](O)[C@]1(C)O",
   "cl_pred_log10": -0.607994,
   "cl_obs_log10": -0.221849,
   "vd_pred_log10": 0.090555,
   "vd_obs_log10": 1.518514,
   "spread_cl": 0.657827,
   "spread_vd": 0.542836,
   "auc_pred": 4055.028,
   "auc_obs": 1666.667,
   "cmax_pred": 811.792,
   "cmax_obs": 30.303,
   "abs_error_cl": 0.386145,
   "abs_error_vd": 1.427959,
   "covered_auc": true,
   "covered_cmax": false,
   "nn_tanimoto_train": 0.2906,
   "pc": [
    1.0,
    0.522,
    0.7913
   ]
  },
  {
   "inchikey": "NMUSYJAQQFHJEW-KVTDHHQDSA-N",
   "name": "Azacitidine",
   "smiles": "Nc1ncn([C@@H]2O[C@H](CO)[C@@H](O)[C@H]2O)c(=O)n1",
   "cl_pred_log10": -0.17427,
   "cl_obs_log10": 0.322219,
   "vd_pred_log10": -0.137307,
   "vd_obs_log10": -0.327902,
   "spread_cl": 0.578058,
   "spread_vd": 0.304588,
   "auc_pred": 1493.723,
   "auc_obs": 476.19,
   "cmax_pred": 1371.85,
   "cmax_obs": 2127.66,
   "abs_error_cl": 0.496489,
   "abs_error_vd": 0.190596,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.6087,
   "pc": [
    0.1775,
    -0.177,
    0.2099
   ]
  },
  {
   "inchikey": "NTHPAPBPFQJABD-UHFFFAOYSA-N",
   "name": null,
   "smiles": "Cn1cc(C(=O)C2CCc3[nH]cnc3C2)c2ccccc21",
   "cl_pred_log10": -0.62112,
   "cl_obs_log10": -0.374893,
   "vd_pred_log10": 0.282934,
   "vd_obs_log10": 0.423246,
   "spread_cl": 0.655286,
   "spread_vd": 0.369987,
   "auc_pred": 4179.459,
   "auc_obs": 2370.792,
   "cmax_pred": 521.273,
   "cmax_obs": 377.358,
   "abs_error_cl": 0.246227,
   "abs_error_vd": 0.140311,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.2754,
   "pc": [
    -0.2529,
    -0.0493,
    -0.1032
   ]
  },
  {
   "inchikey": "NUKYPUAOHBNCPY-UHFFFAOYSA-N",
   "name": "Dalfampridine",
   "smiles": "Nc1ccncc1",
   "cl_pred_log10": -0.248171,
   "cl_obs_log10": -0.253366,
   "vd_pred_log10": 0.179597,
   "vd_obs_log10": 0.414973,
   "spread_cl": 0.283872,
   "spread_vd": 0.51144,
   "auc_pred": 1770.806,
   "auc_obs": 1792.115,
   "cmax_pred": 661.307,
   "cmax_obs": 384.615,
   "abs_error_cl": 0.005195,
   "abs_error_vd": 0.235377,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.2143,
   "pc": [
    -0.3155,
    -0.0206,
    0.0297
   ]
  },
  {
   "inchikey": "NUQZXROIVGBRGR-UHFFFAOYSA-N",
   "name": "XK469R",
   "smiles": "CC(Oc1ccc(Oc2cnc3ccc(Cl)cc3n2)cc1)C(=O)O",
   "cl_pred_log10": -1.106029,
   "cl_obs_log10": -2.522879,
   "vd_pred_log10": -0.707655,
   "vd_obs_log10": -0.721246,
   "spread_cl": 0.722292,
   "spread_vd": 0.309228,
   "auc_pred": 12765.254,
   "auc_obs": 333333.333,
   "cmax_pred": 5101.0,
   "cmax_obs": 5263.158,
   "abs_error_cl": 1.416849,
   "abs_error_vd": 0.013591,
   "covered_auc": false,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.2857,
   "pc": [
    -0.3017,
    -0.0207,
    -0.0529
   ]
  },
  {
   "inchikey": "NWIUTZDMDHAVTP-UHFFFAOYSA-N",
   "name": "Betaxolol",
   "smiles": "CC(C)NCC(O)COc1ccc(CCOCC2CC2)cc1",
   "cl_pred_log10": -0.266424,
   "cl_obs_log10": -0.69037,
   "vd_pred_log10": 0.432332,
   "vd_obs_log10": 0.681241,
   "spread_cl": 0.337061,
   "spread_vd": 0.346726,
   "auc_pred": 1846.816,
   "auc_obs": 4901.961,
   "cmax_pred": 369.546,
   "cmax_obs": 208.333,
   "abs_error_cl": 0.423946,
   "abs_error_vd": 0.24891,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.6809,
   "pc": [
    -0.1376,
    -0.0624,
    0.6813
   ]
  },
  {
   "inchikey": "NXWGWUVGUSFQJC-UHFFFAOYSA-N",
   "name": null,
   "smiles": "Cc1cc2c(OCC(O)CNC(C)C)cccc2[nH]1",
   "cl_pred_log10": -0.433906,
   "cl_obs_log10": -0.45618,
   "vd_pred_log10": 0.352146,
   "vd_obs_log10": 0.33646,
   "spread_cl": 0.445677,
   "spread_vd": 0.29541,
   "auc_pred": 2715.853,
   "auc_obs": 2858.776,
   "cmax_pred": 444.482,
   "cmax_obs": 460.829,
   "abs_error_cl": 0.022274,
   "abs_error_vd": 0.015686,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.617,
   "pc": [
    -0.2298,
    0.0696,
    0.3681
   ]
  },
  {
   "inchikey": "ODAIHABQVKJNIY-DHUKMVCYSA-N",
   "name": null,
   "smiles": "CCCC(NC(C)C(=O)N1C(C(=O)O)C[C@@H]2CCCC[C@@H]21)C(=O)O",
   "cl_pred_log10": -1.03912,
   "cl_obs_log10": -0.9914,
   "vd_pred_log10": -0.501229,
   "vd_obs_log10": -0.119186,
   "spread_cl": 0.633196,
   "spread_vd": 0.355155,
   "auc_pred": 10942.587,
   "auc_obs": 9803.922,
   "cmax_pred": 3171.239,
   "cmax_obs": 1315.789,
   "abs_error_cl": 0.04772,
   "abs_error_vd": 0.382043,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.5,
   "pc": [
    0.0454,
    -0.1072,
    0.6182
   ]
  },
  {
   "inchikey": "OEXHQOGQTVQTAT-BZQJJPTISA-N",
   "name": null,
   "smiles": "CC(C)[N+]1(C)[C@@H]2CC[C@H]1CC(OC(=O)C(CO)c1ccccc1)C2",
   "cl_pred_log10": -0.183172,
   "cl_obs_log10": 0.275081,
   "vd_pred_log10": 0.297129,
   "vd_obs_log10": 0.70757,
   "spread_cl": 0.341084,
   "spread_vd": 0.400967,
   "auc_pred": 1524.657,
   "auc_obs": 530.786,
   "cmax_pred": 504.511,
   "cmax_obs": 196.078,
   "abs_error_cl": 0.458253,
   "abs_error_vd": 0.410441,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.6538,
   "pc": [
    0.0432,
    0.0617,
    0.3451
   ]
  },
  {
   "inchikey": "OGHNVEJMJSYVRP-UHFFFAOYSA-N",
   "name": "Carvedilol",
   "smiles": "COc1ccccc1OCCNCC(O)COc1cccc2[nH]c3ccccc3c12",
   "cl_pred_log10": -0.312239,
   "cl_obs_log10": -0.329754,
   "vd_pred_log10": 0.088976,
   "vd_obs_log10": 0.113943,
   "spread_cl": 0.317334,
   "spread_vd": 0.510276,
   "auc_pred": 2052.292,
   "auc_obs": 2136.752,
   "cmax_pred": 814.75,
   "cmax_obs": 769.231,
   "abs_error_cl": 0.017515,
   "abs_error_vd": 0.024968,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.4462,
   "pc": [
    -0.1517,
    0.147,
    0.1692
   ]
  },
  {
   "inchikey": "OPBPMGYBSDKJBT-CFOSGXAOSA-N",
   "name": null,
   "smiles": "CC[C@@]1(O)C[C@H](O[C@@H]2C[C@H](N3CCOCC3)[C@H](O)[C@H](C)O2)c2c(O)c3c(c(O)c2[C@H]1O)C(=O)c1cccc(O)c1C3=O",
   "cl_pred_log10": -0.48003,
   "cl_obs_log10": 0.409595,
   "vd_pred_log10": 0.766803,
   "vd_obs_log10": 1.320146,
   "spread_cl": 0.589241,
   "spread_vd": 0.645233,
   "auc_pred": 3020.162,
   "auc_obs": 389.408,
   "cmax_pred": 171.079,
   "cmax_obs": 47.847,
   "abs_error_cl": 0.889625,
   "abs_error_vd": 0.553343,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.3824,
   "pc": [
    1.0,
    0.5714,
    -0.4354
   ]
  },
  {
   "inchikey": "OQGWJZOWLHWFME-UHFFFAOYSA-N",
   "name": "Piroximone",
   "smiles": "CCc1[nH]c(=O)[nH]c1C(=O)c1ccncc1",
   "cl_pred_log10": -0.367481,
   "cl_obs_log10": -0.266161,
   "vd_pred_log10": -0.047443,
   "vd_obs_log10": -0.187087,
   "spread_cl": 0.556048,
   "spread_vd": 0.417328,
   "auc_pred": 2330.671,
   "auc_obs": 1845.7,
   "cmax_pred": 1115.432,
   "cmax_obs": 1538.462,
   "abs_error_cl": 0.10132,
   "abs_error_vd": 0.139643,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.2245,
   "pc": [
    -0.1939,
    -0.0723,
    0.1226
   ]
  },
  {
   "inchikey": "ORFOPKXBNMVMKC-XPKAQORNSA-N",
   "name": null,
   "smiles": "CC(C)(ON=C(C(=O)NC1C(=O)N2C(C(=O)O)=C(C[n+]3ccccc3)CS[C@H]12)c1csc(N)n1)C(=O)[O-]",
   "cl_pred_log10": -0.93657,
   "cl_obs_log10": -0.841638,
   "vd_pred_log10": -0.724902,
   "vd_obs_log10": -0.508638,
   "spread_cl": 0.401792,
   "spread_vd": 0.169412,
   "auc_pred": 8641.12,
   "auc_obs": 6944.444,
   "cmax_pred": 5307.653,
   "cmax_obs": 3225.806,
   "abs_error_cl": 0.094933,
   "abs_error_vd": 0.216264,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.6163,
   "pc": [
    0.6572,
    -1.0,
    -0.3955
   ]
  },
  {
   "inchikey": "OXTYVEUAQHPPMV-UHFFFAOYSA-N",
   "name": null,
   "smiles": "C=CCN(C1=NCCN1)c1c(Cl)cccc1Cl",
   "cl_pred_log10": -0.400591,
   "cl_obs_log10": -0.142668,
   "vd_pred_log10": 0.263178,
   "vd_obs_log10": 0.434569,
   "spread_cl": 0.411007,
   "spread_vd": 0.45228,
   "auc_pred": 2515.309,
   "auc_obs": 1388.889,
   "cmax_pred": 545.534,
   "cmax_obs": 367.647,
   "abs_error_cl": 0.257924,
   "abs_error_vd": 0.171391,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.2745,
   "pc": [
    -0.3924,
    0.2365,
    -0.2995
   ]
  },
  {
   "inchikey": "OYKZKGBMHATGTA-UHFFFAOYSA-N",
   "name": "PF-4776548",
   "smiles": "COc1cc(F)ccc1Cn1ccc2c3c(ncc21)C(=O)N(O)CC3",
   "cl_pred_log10": -0.567974,
   "cl_obs_log10": 0.158362,
   "vd_pred_log10": 0.180406,
   "vd_obs_log10": 0.755875,
   "spread_cl": 0.4478,
   "spread_vd": 0.489659,
   "auc_pred": 3698.056,
   "auc_obs": 694.444,
   "cmax_pred": 660.076,
   "cmax_obs": 175.439,
   "abs_error_cl": 0.726336,
   "abs_error_vd": 0.575469,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.241,
   "pc": [
    0.0116,
    0.0901,
    -0.2482
   ]
  },
  {
   "inchikey": "PAJMKGZZBBTTOY-YRIDSSQKSA-N",
   "name": null,
   "smiles": "CCCCC[C@@H](O)CC[C@H]1[C@@H]2Cc3cccc(OCC(=O)O)c3C[C@@H]2C[C@@H]1O",
   "cl_pred_log10": -0.84429,
   "cl_obs_log10": -0.192465,
   "vd_pred_log10": -0.39051,
   "vd_obs_log10": -0.638272,
   "spread_cl": 1.051782,
   "spread_vd": 0.402483,
   "auc_pred": 6986.984,
   "auc_obs": 1557.632,
   "cmax_pred": 2457.595,
   "cmax_obs": 4347.826,
   "abs_error_cl": 0.651825,
   "abs_error_vd": 0.247762,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.3378,
   "pc": [
    0.2194,
    0.229,
    0.519
   ]
  },
  {
   "inchikey": "PDQGEKGUTOTUNV-TZSSRYMLSA-N",
   "name": null,
   "smiles": "COc1cccc2c1C(=O)c1c(O)c3c(c(O)c1C2=O)C[C@@](O)(C(=O)CO)C[C@@H]3O[C@H]1C[C@H](N)[C@H](I)[C@H](C)O1",
   "cl_pred_log10": -0.066878,
   "cl_obs_log10": 0.924279,
   "vd_pred_log10": 0.98939,
   "vd_obs_log10": 1.729165,
   "spread_cl": 0.472831,
   "spread_vd": 0.720375,
   "auc_pred": 1166.481,
   "auc_obs": 119.048,
   "cmax_pred": 102.473,
   "cmax_obs": 18.657,
   "abs_error_cl": 0.991157,
   "abs_error_vd": 0.739775,
   "covered_auc": false,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.7952,
   "pc": [
    1.0,
    0.9012,
    -0.8299
   ]
  },
  {
   "inchikey": "PIMQWRZWLQKKBJ-SFHVURJKSA-N",
   "name": null,
   "smiles": "CCc1cnn2c(NCc3ccc[n+]([O-])c3)cc(N3CCCC[C@H]3CCO)nc12",
   "cl_pred_log10": -0.579206,
   "cl_obs_log10": -0.554396,
   "vd_pred_log10": 0.217448,
   "vd_obs_log10": -0.49485,
   "spread_cl": 0.739614,
   "spread_vd": 0.618477,
   "auc_pred": 3794.946,
   "auc_obs": 3584.229,
   "cmax_pred": 606.111,
   "cmax_obs": 3125.0,
   "abs_error_cl": 0.02481,
   "abs_error_vd": 0.712298,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.2258,
   "pc": [
    -0.0861,
    -0.2514,
    0.0928
   ]
  },
  {
   "inchikey": "PNVNVHUZROJLTJ-UHFFFAOYSA-N",
   "name": "Venlafaxine",
   "smiles": "COc1ccc(C(CN(C)C)C2(O)CCCCC2)cc1",
   "cl_pred_log10": -0.581123,
   "cl_obs_log10": -0.075721,
   "vd_pred_log10": 0.459733,
   "vd_obs_log10": 0.643453,
   "spread_cl": 0.60975,
   "spread_vd": 0.400112,
   "auc_pred": 3811.74,
   "auc_obs": 1190.476,
   "cmax_pred": 346.95,
   "cmax_obs": 227.273,
   "abs_error_cl": 0.505403,
   "abs_error_vd": 0.183719,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.2889,
   "pc": [
    -0.0387,
    0.1697,
    0.3937
   ]
  },
  {
   "inchikey": "PPTYJKAXVCCBDU-UHFFFAOYSA-N",
   "name": "Flunitrazepam",
   "smiles": "CN1C(=O)CN=C(c2ccccc2F)c2cc([N+](=O)[O-])ccc21",
   "cl_pred_log10": -0.685393,
   "cl_obs_log10": -1.075721,
   "vd_pred_log10": 0.031222,
   "vd_obs_log10": 0.278754,
   "spread_cl": 0.512538,
   "spread_vd": 0.53399,
   "auc_pred": 4846.11,
   "auc_obs": 11904.762,
   "cmax_pred": 930.633,
   "cmax_obs": 526.316,
   "abs_error_cl": 0.390327,
   "abs_error_vd": 0.247532,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.2985,
   "pc": [
    -0.4144,
    0.2085,
    -0.9984
   ]
  },
  {
   "inchikey": "PVCULFYROUOVGJ-UHFFFAOYSA-N",
   "name": "Laromustine",
   "smiles": "CNC(=O)N(N(CCCl)S(C)(=O)=O)S(C)(=O)=O",
   "cl_pred_log10": -0.690339,
   "cl_obs_log10": 0.141763,
   "vd_pred_log10": -0.304085,
   "vd_obs_log10": -0.055517,
   "spread_cl": 0.617477,
   "spread_vd": 0.348249,
   "auc_pred": 4901.617,
   "auc_obs": 721.501,
   "cmax_pred": 2014.119,
   "cmax_obs": 1136.364,
   "abs_error_cl": 0.832103,
   "abs_error_vd": 0.248568,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.2927,
   "pc": [
    -0.1989,
    -0.0031,
    0.3759
   ]
  },
  {
   "inchikey": "PVHUJELLJLJGLN-UHFFFAOYSA-N",
   "name": "Nitrendipine",
   "smiles": "CCOC(=O)C1=C(C)NC(C)=C(C(=O)OC)C1c1cccc([N+](=O)[O-])c1",
   "cl_pred_log10": -0.390502,
   "cl_obs_log10": 0.176091,
   "vd_pred_log10": -0.094372,
   "vd_obs_log10": 0.78533,
   "spread_cl": 0.545765,
   "spread_vd": 0.515301,
   "auc_pred": 2457.55,
   "auc_obs": 666.667,
   "cmax_pred": 1242.716,
   "cmax_obs": 163.934,
   "abs_error_cl": 0.566594,
   "abs_error_vd": 0.879702,
   "covered_auc": true,
   "covered_cmax": false,
   "nn_tanimoto_train": 0.6364,
   "pc": [
    0.0604,
    -0.0092,
    0.4592
   ]
  },
  {
   "inchikey": "PWAUCHMQEXVFJR-QPFKGPCDSA-N",
   "name": null,
   "smiles": "Cc1cc(=O)c(C(=O)NC(C(=O)NC2C(=O)N3C(C(=O)O)=C(CSc4nnnn4C)CS[C@H]23)c2ccc(O)cc2)c[nH]1",
   "cl_pred_log10": -1.001059,
   "cl_obs_log10": -1.540608,
   "vd_pred_log10": -0.721466,
   "vd_obs_log10": -0.823909,
   "spread_cl": 0.475692,
   "spread_vd": 0.197774,
   "auc_pred": 10024.416,
   "auc_obs": 34722.222,
   "cmax_pred": 5265.822,
   "cmax_obs": 6666.667,
   "abs_error_cl": 0.539548,
   "abs_error_vd": 0.102443,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.6842,
   "pc": [
    0.303,
    -1.0,
    -0.2996
   ]
  },
  {
   "inchikey": "PWVXXGRKLHYWKM-LJQANCHMSA-N",
   "name": "Eletriptan",
   "smiles": "CN1CCC[C@@H]1Cc1c[nH]c2ccc(CCS(=O)(=O)c3ccccc3)cc12",
   "cl_pred_log10": -0.618128,
   "cl_obs_log10": -0.497573,
   "vd_pred_log10": 0.412535,
   "vd_obs_log10": 0.20412,
   "spread_cl": 0.539438,
   "spread_vd": 0.561529,
   "auc_pred": 4150.76,
   "auc_obs": 3144.654,
   "cmax_pred": 386.781,
   "cmax_obs": 625.0,
   "abs_error_cl": 0.120555,
   "abs_error_vd": 0.208415,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.4286,
   "pc": [
    -0.2826,
    0.1161,
    -0.0118
   ]
  },
  {
   "inchikey": "PZFAZQUREQIODZ-LJQANCHMSA-N",
   "name": null,
   "smiles": "O=c1ccc2ncc(=O)n3c2n1C[C@H]3CN1CCC(NCc2cc3c(cn2)OCCC3)CC1",
   "cl_pred_log10": -0.345114,
   "cl_obs_log10": -0.256647,
   "vd_pred_log10": 0.269317,
   "vd_obs_log10": 0.431364,
   "spread_cl": 0.545121,
   "spread_vd": 0.514363,
   "auc_pred": 2213.675,
   "auc_obs": 1805.706,
   "cmax_pred": 537.878,
   "cmax_obs": 370.37,
   "abs_error_cl": 0.088467,
   "abs_error_vd": 0.162047,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.2316,
   "pc": [
    -0.159,
    -0.0277,
    0.0282
   ]
  },
  {
   "inchikey": "QAWIHIJWNYOLBE-PTLFGRINSA-N",
   "name": null,
   "smiles": "NC(C(=O)O)[C@@H]1CC(Cl)=NO1",
   "cl_pred_log10": -0.781511,
   "cl_obs_log10": -1.383,
   "vd_pred_log10": -0.572928,
   "vd_obs_log10": -0.30103,
   "spread_cl": 0.542849,
   "spread_vd": 0.246532,
   "auc_pred": 6046.598,
   "auc_obs": 24154.589,
   "cmax_pred": 3740.486,
   "cmax_obs": 2000.0,
   "abs_error_cl": 0.601489,
   "abs_error_vd": 0.271898,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.2258,
   "pc": [
    -0.0599,
    -0.1038,
    0.1948
   ]
  },
  {
   "inchikey": "QHMBSVQNZZTUGM-ZWKOTPCHSA-N",
   "name": "Cannabidiol",
   "smiles": "C=C(C)[C@@H]1CCC(C)=C[C@H]1c1c(O)cc(CCCCC)cc1O",
   "cl_pred_log10": -0.275657,
   "cl_obs_log10": -0.089909,
   "vd_pred_log10": 0.441894,
   "vd_obs_log10": 0.825426,
   "spread_cl": 0.490704,
   "spread_vd": 0.593849,
   "auc_pred": 1886.502,
   "auc_obs": 1230.012,
   "cmax_pred": 361.498,
   "cmax_obs": 149.477,
   "abs_error_cl": 0.185748,
   "abs_error_vd": 0.383532,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.2679,
   "pc": [
    -0.1257,
    0.1633,
    0.6597
   ]
  },
  {
   "inchikey": "QHSMEGADRFZVNE-UHFFFAOYSA-N",
   "name": "Hydroxymidazolam",
   "smiles": "OCc1ncc2n1-c1ccc(Cl)cc1C(c1ccccc1F)=NC2",
   "cl_pred_log10": -0.484361,
   "cl_obs_log10": -0.23463,
   "vd_pred_log10": 0.228954,
   "vd_obs_log10": -0.113509,
   "spread_cl": 0.516058,
   "spread_vd": 0.507427,
   "auc_pred": 3050.431,
   "auc_obs": 1716.444,
   "cmax_pred": 590.264,
   "cmax_obs": 1298.701,
   "abs_error_cl": 0.249732,
   "abs_error_vd": 0.342463,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.4286,
   "pc": [
    -0.5482,
    0.2312,
    -1.0
   ]
  },
  {
   "inchikey": "QLJODMDSTUBWDW-SGFUJYLFSA-N",
   "name": null,
   "smiles": "CCC(C)C(=O)O[C@H]1C[C@@H](C)C=C2C=C[C@H](C)[C@H](CC[C@@H](O)C[C@@H](O)CC(=O)O)[C@H]21",
   "cl_pred_log10": -0.334134,
   "cl_obs_log10": -0.364516,
   "vd_pred_log10": -0.319787,
   "vd_obs_log10": -0.060481,
   "spread_cl": 0.505638,
   "spread_vd": 0.461078,
   "auc_pred": 2158.41,
   "auc_obs": 2314.815,
   "cmax_pred": 2088.271,
   "cmax_obs": 1149.425,
   "abs_error_cl": 0.030382,
   "abs_error_vd": 0.259306,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.2105,
   "pc": [
    0.2347,
    -0.0533,
    0.8809
   ]
  },
  {
   "inchikey": "QRXWMOHMRWLFEY-UHFFFAOYSA-N",
   "name": "Isoniazide",
   "smiles": "NNC(=O)c1ccncc1",
   "cl_pred_log10": -0.485952,
   "cl_obs_log10": -0.352617,
   "vd_pred_log10": -0.148245,
   "vd_obs_log10": -0.086186,
   "spread_cl": 0.382346,
   "spread_vd": 0.369061,
   "auc_pred": 3061.623,
   "auc_obs": 2252.252,
   "cmax_pred": 1406.84,
   "cmax_obs": 1219.512,
   "abs_error_cl": 0.133335,
   "abs_error_vd": 0.062059,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.3235,
   "pc": [
    -0.2141,
    -0.1515,
    0.1475
   ]
  },
  {
   "inchikey": "QSAHHFJAWATNBG-UHFFFAOYSA-N",
   "name": "Y 20811",
   "smiles": "Cc1ccc(-n2ccnc2)cc1C(O)c1c(C)cc(C(=O)O)cc1C",
   "cl_pred_log10": -0.881227,
   "cl_obs_log10": -0.757956,
   "vd_pred_log10": -0.427621,
   "vd_obs_log10": -0.431798,
   "spread_cl": 0.457068,
   "spread_vd": 0.577005,
   "auc_pred": 7607.238,
   "auc_obs": 5727.377,
   "cmax_pred": 2676.83,
   "cmax_obs": 2702.703,
   "abs_error_cl": 0.123271,
   "abs_error_vd": 0.004177,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.24,
   "pc": [
    -0.2588,
    -0.1727,
    -0.0219
   ]
  },
  {
   "inchikey": "RCSLUNOLLUVOOG-NSHDSACASA-N",
   "name": "R 82913",
   "smiles": "CC(C)=CCN1Cc2cc(Cl)cc3[nH]c(=S)n(c23)C[C@@H]1C",
   "cl_pred_log10": -0.433442,
   "cl_obs_log10": -0.204398,
   "vd_pred_log10": 0.518308,
   "vd_obs_log10": 1.342028,
   "spread_cl": 0.509563,
   "spread_vd": 0.596104,
   "auc_pred": 2712.951,
   "auc_obs": 1601.025,
   "cmax_pred": 303.174,
   "cmax_obs": 45.496,
   "abs_error_cl": 0.229044,
   "abs_error_vd": 0.823719,
   "covered_auc": true,
   "covered_cmax": false,
   "nn_tanimoto_train": 0.3,
   "pc": [
    -0.1087,
    0.1901,
    0.1322
   ]
  },
  {
   "inchikey": "REYFJDPCWQRWAA-UHFFFAOYSA-N",
   "name": "Antazoline",
   "smiles": "c1ccc(CN(CC2=NCCN2)c2ccccc2)cc1",
   "cl_pred_log10": -0.30931,
   "cl_obs_log10": 0.071956,
   "vd_pred_log10": 0.570131,
   "vd_obs_log10": 0.591065,
   "spread_cl": 0.379611,
   "spread_vd": 0.482511,
   "auc_pred": 2038.494,
   "auc_obs": 847.314,
   "cmax_pred": 269.072,
   "cmax_obs": 256.41,
   "abs_error_cl": 0.381265,
   "abs_error_vd": 0.020933,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.3846,
   "pc": [
    -0.4316,
    0.0817,
    -0.2281
   ]
  },
  {
   "inchikey": "RGPDEAGGEXEMMM-UHFFFAOYSA-N",
   "name": "Nefopam",
   "smiles": "CN1CCOC(c2ccccc2)c2ccccc2C1",
   "cl_pred_log10": -0.288385,
   "cl_obs_log10": -0.142668,
   "vd_pred_log10": 0.734479,
   "vd_obs_log10": 0.748188,
   "spread_cl": 0.381537,
   "spread_vd": 0.411428,
   "auc_pred": 1942.605,
   "auc_obs": 1388.889,
   "cmax_pred": 184.298,
   "cmax_obs": 178.571,
   "abs_error_cl": 0.145717,
   "abs_error_vd": 0.013709,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.3469,
   "pc": [
    -0.1828,
    0.1613,
    -0.0902
   ]
  },
  {
   "inchikey": "RJMIEHBSYVWVIN-UHFFFAOYSA-N",
   "name": null,
   "smiles": "CC(C(=O)O)c1ccc(N2Cc3ccccc3C2=O)cc1",
   "cl_pred_log10": -1.18866,
   "cl_obs_log10": -1.408935,
   "vd_pred_log10": -0.649147,
   "vd_obs_log10": -0.920819,
   "spread_cl": 0.430426,
   "spread_vd": 0.438892,
   "auc_pred": 15440.443,
   "auc_obs": 25641.026,
   "cmax_pred": 4458.069,
   "cmax_obs": 8333.333,
   "abs_error_cl": 0.220276,
   "abs_error_vd": 0.271672,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.3778,
   "pc": [
    -0.052,
    0.0021,
    -0.2956
   ]
  },
  {
   "inchikey": "RMHMFHUVIITRHF-UHFFFAOYSA-N",
   "name": "Pirenzepine",
   "smiles": "CN1CCN(CC(=O)N2c3ccccc3C(=O)Nc3cccnc32)CC1",
   "cl_pred_log10": -0.692974,
   "cl_obs_log10": -0.779369,
   "vd_pred_log10": 0.291711,
   "vd_obs_log10": 0.232996,
   "spread_cl": 0.535699,
   "spread_vd": 0.513815,
   "auc_pred": 4931.448,
   "auc_obs": 6016.847,
   "cmax_pred": 510.844,
   "cmax_obs": 584.795,
   "abs_error_cl": 0.086395,
   "abs_error_vd": 0.058715,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.3485,
   "pc": [
    -0.2112,
    0.0813,
    -0.6414
   ]
  },
  {
   "inchikey": "ROTCPJFWLNDKHU-UHFFFAOYSA-N",
   "name": "Hydroxyimipramine, 2-",
   "smiles": "CN(C)CCCN1c2ccccc2CCc2cc(O)ccc21",
   "cl_pred_log10": 0.067483,
   "cl_obs_log10": -0.258061,
   "vd_pred_log10": 0.832615,
   "vd_obs_log10": 0.819544,
   "spread_cl": 0.375092,
   "spread_vd": 0.441512,
   "auc_pred": 856.085,
   "auc_obs": 1811.594,
   "cmax_pred": 147.023,
   "cmax_obs": 151.515,
   "abs_error_cl": 0.325544,
   "abs_error_vd": 0.013071,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.4889,
   "pc": [
    -0.5019,
    0.3054,
    -0.2538
   ]
  },
  {
   "inchikey": "RXOVOXFAAGIKDQ-UHFFFAOYSA-N",
   "name": "Brostallicin",
   "smiles": "C=C(Br)C(=O)Nc1cc(C(=O)Nc2cc(C(=O)Nc3cc(C(=O)Nc4cc(C(=O)NCCN=C(N)N)n(C)c4)n(C)c3)n(C)c2)n(C)c1",
   "cl_pred_log10": -0.989036,
   "cl_obs_log10": -0.510042,
   "vd_pred_log10": 0.058289,
   "vd_obs_log10": -0.443697,
   "spread_cl": 0.925795,
   "spread_vd": 0.766007,
   "auc_pred": 9750.708,
   "auc_obs": 3236.246,
   "cmax_pred": 874.401,
   "cmax_obs": 2777.778,
   "abs_error_cl": 0.478995,
   "abs_error_vd": 0.501987,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.209,
   "pc": [
    -0.1822,
    -0.2075,
    0.2877
   ]
  },
  {
   "inchikey": "RZTAMFZIAATZDJ-UHFFFAOYSA-N",
   "name": "Felodipine",
   "smiles": "CCOC(=O)C1=C(C)NC(C)=C(C(=O)OC)C1c1cccc(Cl)c1Cl",
   "cl_pred_log10": -0.558244,
   "cl_obs_log10": -0.180456,
   "vd_pred_log10": 0.425611,
   "vd_obs_log10": 0.643453,
   "spread_cl": 0.568651,
   "spread_vd": 0.561936,
   "auc_pred": 3616.133,
   "auc_obs": 1515.152,
   "cmax_pred": 375.309,
   "cmax_obs": 227.273,
   "abs_error_cl": 0.377788,
   "abs_error_vd": 0.217842,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.4667,
   "pc": [
    0.0321,
    0.0521,
    0.3796
   ]
  },
  {
   "inchikey": "SECKRCOLJRRGGV-UHFFFAOYSA-N",
   "name": "Vardenafil",
   "smiles": "CCCc1nc(C)c2c(=O)[nH]c(-c3cc(S(=O)(=O)N4CCN(CC)CC4)ccc3OCC)nn12",
   "cl_pred_log10": -0.683667,
   "cl_obs_log10": -0.107905,
   "vd_pred_log10": 0.097361,
   "vd_obs_log10": 0.477121,
   "spread_cl": 0.606959,
   "spread_vd": 0.616637,
   "auc_pred": 4826.882,
   "auc_obs": 1282.051,
   "cmax_pred": 799.169,
   "cmax_obs": 333.333,
   "abs_error_cl": 0.575761,
   "abs_error_vd": 0.37976,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.383,
   "pc": [
    -0.0936,
    -0.0215,
    -0.3664
   ]
  },
  {
   "inchikey": "SGOIRFVFHAKUTI-ZCFIWIBFSA-N",
   "name": null,
   "smiles": "C[C@H](Cn1cnc2c(N)ncnc21)OCP(=O)(O)O",
   "cl_pred_log10": -0.661809,
   "cl_obs_log10": -0.730487,
   "vd_pred_log10": -0.165014,
   "vd_obs_log10": -0.080922,
   "spread_cl": 0.441463,
   "spread_vd": 0.481993,
   "auc_pred": 4589.956,
   "auc_obs": 5376.344,
   "cmax_pred": 1462.224,
   "cmax_obs": 1204.819,
   "abs_error_cl": 0.068679,
   "abs_error_vd": 0.084092,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.3065,
   "pc": [
    -0.112,
    -0.2924,
    0.3259
   ]
  },
  {
   "inchikey": "SHDRLYFPFHJQCU-IRRIJOERSA-N",
   "name": null,
   "smiles": "C[C@]12CC[C@@H]3c4ccc([O-])cc4C[C@H](CCCCCCCCC[S+](O)CCCC(F)(F)C(F)(F)F)C3[C@@H]1CC[C@@H]2O",
   "cl_pred_log10": -0.441979,
   "cl_obs_log10": -0.149967,
   "vd_pred_log10": 0.341244,
   "vd_obs_log10": 0.618048,
   "spread_cl": 0.846416,
   "spread_vd": 0.712266,
   "auc_pred": 2766.808,
   "auc_obs": 1412.429,
   "cmax_pred": 455.781,
   "cmax_obs": 240.964,
   "abs_error_cl": 0.292012,
   "abs_error_vd": 0.276804,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.2442,
   "pc": [
    -0.0523,
    0.3217,
    0.6785
   ]
  },
  {
   "inchikey": "SQKXYSGRELMAAU-UHFFFAOYSA-N",
   "name": "Imidafenacin",
   "smiles": "Cc1nccn1CCC(C(N)=O)(c1ccccc1)c1ccccc1",
   "cl_pred_log10": -0.647725,
   "cl_obs_log10": -0.436519,
   "vd_pred_log10": 0.060051,
   "vd_obs_log10": 0.178977,
   "spread_cl": 0.495275,
   "spread_vd": 0.518127,
   "auc_pred": 4443.496,
   "auc_obs": 2732.24,
   "cmax_pred": 870.862,
   "cmax_obs": 662.252,
   "abs_error_cl": 0.211206,
   "abs_error_vd": 0.118926,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.4364,
   "pc": [
    -0.2427,
    -0.1777,
    -0.1836
   ]
  },
  {
   "inchikey": "STQGQHZAVUOBTE-VGBVRHCVSA-N",
   "name": "Daunorubicin",
   "smiles": "COc1cccc2c1C(=O)c1c(O)c3c(c(O)c1C2=O)C[C@@](O)(C(C)=O)C[C@@H]3O[C@H]1C[C@H](N)[C@H](O)[C@H](C)O1",
   "cl_pred_log10": -0.24831,
   "cl_obs_log10": 0.455484,
   "vd_pred_log10": 1.026118,
   "vd_obs_log10": 1.505828,
   "spread_cl": 0.560037,
   "spread_vd": 0.59268,
   "auc_pred": 1771.374,
   "auc_obs": 350.361,
   "cmax_pred": 94.163,
   "cmax_obs": 31.201,
   "abs_error_cl": 0.703795,
   "abs_error_vd": 0.47971,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.7875,
   "pc": [
    1.0,
    0.92,
    -0.8152
   ]
  },
  {
   "inchikey": "SUOGUKJEXYJHTD-XPWYCUBJSA-N",
   "name": null,
   "smiles": "COC1=C2C(C)[C@@H](OC(=O)C(O)C(NC(=O)OC(C)(C)C)c3ccccc3)C[C@@](O)([C@@H](OC(=O)c3ccccc3)[C@@H]3[C@]4(OC(C)=O)CO[C@@H]4C[C@H](OC)[C@@]3(C)C1=O)C2(C)C",
   "cl_pred_log10": -0.225414,
   "cl_obs_log10": -0.180456,
   "vd_pred_log10": 0.720079,
   "vd_obs_log10": 1.681241,
   "spread_cl": 0.233323,
   "spread_vd": 0.533465,
   "auc_pred": 1680.403,
   "auc_obs": 1515.152,
   "cmax_pred": 190.511,
   "cmax_obs": 20.833,
   "abs_error_cl": 0.044957,
   "abs_error_vd": 0.961162,
   "covered_auc": true,
   "covered_cmax": false,
   "nn_tanimoto_train": 0.7596,
   "pc": [
    0.7103,
    0.1777,
    0.19
   ]
  },
  {
   "inchikey": "SUPKOOSCJHTBAH-UHFFFAOYSA-N",
   "name": "Adefovir",
   "smiles": "Nc1ncnc2c1ncn2CCOCP(=O)(O)O",
   "cl_pred_log10": -0.549921,
   "cl_obs_log10": -0.653647,
   "vd_pred_log10": -0.169266,
   "vd_obs_log10": -0.376751,
   "spread_cl": 0.446849,
   "spread_vd": 0.47185,
   "auc_pred": 3547.489,
   "auc_obs": 4504.505,
   "cmax_pred": 1476.611,
   "cmax_obs": 2380.952,
   "abs_error_cl": 0.103726,
   "abs_error_vd": 0.207485,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.3276,
   "pc": [
    -0.1539,
    -0.2408,
    0.2024
   ]
  },
  {
   "inchikey": "TUZYXOIXSAXUGO-RXYRLICESA-N",
   "name": null,
   "smiles": "CCC(C)C(=O)O[C@H]1C[C@H](O)C=C2C=C[C@H](C)[C@H](CC[C@@H](O)C[C@@H](O)CC(=O)O)[C@H]21",
   "cl_pred_log10": -0.365514,
   "cl_obs_log10": -0.075721,
   "vd_pred_log10": -0.322535,
   "vd_obs_log10": -0.337242,
   "spread_cl": 0.50594,
   "spread_vd": 0.491492,
   "auc_pred": 2320.141,
   "auc_obs": 1190.476,
   "cmax_pred": 2101.528,
   "cmax_obs": 2173.913,
   "abs_error_cl": 0.289794,
   "abs_error_vd": 0.014707,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.2083,
   "pc": [
    0.2721,
    -0.015,
    0.9031
   ]
  },
  {
   "inchikey": "TVURRHSHRRELCG-CYBMUJFWSA-N",
   "name": null,
   "smiles": "Oc1ccc([C@H]2CNCCc3c2cc(O)c(O)c3Cl)cc1",
   "cl_pred_log10": -0.036941,
   "cl_obs_log10": 0.396199,
   "vd_pred_log10": 0.284371,
   "vd_obs_log10": -0.30103,
   "spread_cl": 0.564864,
   "spread_vd": 0.528631,
   "auc_pred": 1088.782,
   "auc_obs": 401.606,
   "cmax_pred": 519.552,
   "cmax_obs": 2000.0,
   "abs_error_cl": 0.43314,
   "abs_error_vd": 0.585401,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.2373,
   "pc": [
    -0.2237,
    0.1742,
    0.025
   ]
  },
  {
   "inchikey": "UIAGMCDKSXEBJQ-UHFFFAOYSA-N",
   "name": "Nimodipine",
   "smiles": "COCCOC(=O)C1=C(C)NC(C)=C(C(=O)OC(C)C)C1c1cccc([N+](=O)[O-])c1",
   "cl_pred_log10": -0.395187,
   "cl_obs_log10": -0.045757,
   "vd_pred_log10": 0.026868,
   "vd_obs_log10": 0.041393,
   "spread_cl": 0.52181,
   "spread_vd": 0.574852,
   "auc_pred": 2484.201,
   "auc_obs": 1111.111,
   "cmax_pred": 940.009,
   "cmax_obs": 909.091,
   "abs_error_cl": 0.349429,
   "abs_error_vd": 0.014525,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.5694,
   "pc": [
    0.0313,
    0.0287,
    0.4838
   ]
  },
  {
   "inchikey": "ULGZDMOVFRHVEP-ZWLFKSPASA-N",
   "name": null,
   "smiles": "CC[C@H]1OC(=O)C(C)[C@@H](O[C@H]2C[C@@](C)(OC)[C@@H](O)[C@H](C)O2)[C@H](C)[C@@H](O[C@@H]2O[C@H](C)C[C@H](N(C)C)[C@H]2O)[C@](C)(O)CC(C)C(=O)C(C)[C@@H](O)[C@]1(C)O",
   "cl_pred_log10": -0.528437,
   "cl_obs_log10": -0.473661,
   "vd_pred_log10": 0.1147,
   "vd_obs_log10": -0.022276,
   "spread_cl": 0.695443,
   "spread_vd": 0.541833,
   "auc_pred": 3376.269,
   "auc_obs": 2976.19,
   "cmax_pred": 767.891,
   "cmax_obs": 1052.632,
   "abs_error_cl": 0.054776,
   "abs_error_vd": 0.136977,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.3153,
   "pc": [
    1.0,
    0.5662,
    0.9083
   ]
  },
  {
   "inchikey": "ULSDMUVEXKOYBU-ZDUSSCGKSA-N",
   "name": "Zolmitriptan",
   "smiles": "CN(C)CCc1c[nH]c2ccc(C[C@H]3COC(=O)N3)cc12",
   "cl_pred_log10": -0.377659,
   "cl_obs_log10": -0.395774,
   "vd_pred_log10": 0.260292,
   "vd_obs_log10": 0.255273,
   "spread_cl": 0.480941,
   "spread_vd": 0.362156,
   "auc_pred": 2385.938,
   "auc_obs": 2487.562,
   "cmax_pred": 549.172,
   "cmax_obs": 555.556,
   "abs_error_cl": 0.018115,
   "abs_error_vd": 0.005019,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.4677,
   "pc": [
    -0.1878,
    0.1818,
    0.0915
   ]
  },
  {
   "inchikey": "UPALIKSFLSVKIS-UHFFFAOYSA-N",
   "name": "Amonafide",
   "smiles": "CN(C)CCN1C(=O)c2cccc3cc(N)cc(c23)C1=O",
   "cl_pred_log10": -0.362744,
   "cl_obs_log10": 0.064158,
   "vd_pred_log10": 0.237909,
   "vd_obs_log10": 0.865104,
   "spread_cl": 0.622653,
   "spread_vd": 0.465363,
   "auc_pred": 2305.389,
   "auc_obs": 862.664,
   "cmax_pred": 578.217,
   "cmax_obs": 136.426,
   "abs_error_cl": 0.426903,
   "abs_error_vd": 0.627195,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.2885,
   "pc": [
    -0.2287,
    0.1015,
    -0.4599
   ]
  },
  {
   "inchikey": "USCSJAIWXWYTEH-UHFFFAOYSA-N",
   "name": "Picumast",
   "smiles": "Cc1c(C)c2ccc(OCCCN3CCN(Cc4ccc(Cl)cc4)CC3)cc2oc1=O",
   "cl_pred_log10": -0.634763,
   "cl_obs_log10": -1.107905,
   "vd_pred_log10": 0.63726,
   "vd_obs_log10": 0.113943,
   "spread_cl": 0.504352,
   "spread_vd": 0.525283,
   "auc_pred": 4312.833,
   "auc_obs": 12820.513,
   "cmax_pred": 230.537,
   "cmax_obs": 769.231,
   "abs_error_cl": 0.473143,
   "abs_error_vd": 0.523317,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.3467,
   "pc": [
    -0.2779,
    -0.0002,
    -0.2964
   ]
  },
  {
   "inchikey": "UUMGNNQOCVDZDG-UHFFFAOYSA-N",
   "name": "Falipamil",
   "smiles": "COc1ccc(CCN(C)CCCN2Cc3cc(OC)c(OC)cc3C2=O)cc1OC",
   "cl_pred_log10": -0.305386,
   "cl_obs_log10": -0.025673,
   "vd_pred_log10": 0.290578,
   "vd_obs_log10": 0.380211,
   "spread_cl": 0.501757,
   "spread_vd": 0.445415,
   "auc_pred": 2020.159,
   "auc_obs": 1060.895,
   "cmax_pred": 512.18,
   "cmax_obs": 416.667,
   "abs_error_cl": 0.279713,
   "abs_error_vd": 0.089633,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.4179,
   "pc": [
    -0.1118,
    0.2037,
    -0.1218
   ]
  },
  {
   "inchikey": "UYXAWHWODHRRMR-UHFFFAOYSA-N",
   "name": "Hexobarbital",
   "smiles": "CN1C(=O)NC(=O)C(C)(C2=CCCCC2)C1=O",
   "cl_pred_log10": -0.569148,
   "cl_obs_log10": -0.69037,
   "vd_pred_log10": -0.012171,
   "vd_obs_log10": 0.041393,
   "spread_cl": 0.457619,
   "spread_vd": 0.371256,
   "auc_pred": 3708.067,
   "auc_obs": 4901.961,
   "cmax_pred": 1028.422,
   "cmax_obs": 909.091,
   "abs_error_cl": 0.121222,
   "abs_error_vd": 0.053564,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.25,
   "pc": [
    -0.1924,
    0.0996,
    0.0723
   ]
  },
  {
   "inchikey": "VHFVKMTVMIZMIK-UHFFFAOYSA-N",
   "name": "Chlorophenylpiperazine, m-",
   "smiles": "Clc1cccc(N2CCNCC2)c1",
   "cl_pred_log10": -0.771908,
   "cl_obs_log10": -0.436519,
   "vd_pred_log10": 0.650917,
   "vd_obs_log10": 0.39794,
   "spread_cl": 0.561333,
   "spread_vd": 0.60617,
   "auc_pred": 5914.358,
   "auc_obs": 2732.24,
   "cmax_pred": 223.4,
   "cmax_obs": 400.0,
   "abs_error_cl": 0.335389,
   "abs_error_vd": 0.252976,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.3191,
   "pc": [
    -0.4167,
    0.1891,
    -0.3802
   ]
  },
  {
   "inchikey": "VKQFCGNPDRICFG-UHFFFAOYSA-N",
   "name": "Nisoldipine",
   "smiles": "COC(=O)C1=C(C)NC(C)=C(C(=O)OCC(C)C)C1c1ccccc1[N+](=O)[O-]",
   "cl_pred_log10": -0.42225,
   "cl_obs_log10": -0.045757,
   "vd_pred_log10": 0.108166,
   "vd_obs_log10": 0.740363,
   "spread_cl": 0.582729,
   "spread_vd": 0.56311,
   "auc_pred": 2643.932,
   "auc_obs": 1111.111,
   "cmax_pred": 779.532,
   "cmax_obs": 181.818,
   "abs_error_cl": 0.376493,
   "abs_error_vd": 0.632197,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.4242,
   "pc": [
    0.0472,
    -0.0532,
    0.4469
   ]
  },
  {
   "inchikey": "VMKVDAAFMQKZJS-LFIBNONCSA-N",
   "name": null,
   "smiles": "COc1c(N2CCC/C(=C(\\F)CN)C2)c(F)cc2c(=O)c(C(=O)O)cn(C3CC3)c12",
   "cl_pred_log10": -0.808325,
   "cl_obs_log10": -1.329754,
   "vd_pred_log10": 0.213419,
   "vd_obs_log10": 0.053078,
   "spread_cl": 0.393695,
   "spread_vd": 0.297216,
   "auc_pred": 6431.692,
   "auc_obs": 21367.521,
   "cmax_pred": 611.76,
   "cmax_obs": 884.956,
   "abs_error_cl": 0.521429,
   "abs_error_vd": 0.16034,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.6081,
   "pc": [
    0.0851,
    -0.1673,
    0.1501
   ]
  },
  {
   "inchikey": "VMWNQDUVQKEIOC-CYBMUJFWSA-N",
   "name": "Apomorphine",
   "smiles": "CN1CCc2cccc3c2[C@H]1Cc1ccc(O)c(O)c1-3",
   "cl_pred_log10": -0.244066,
   "cl_obs_log10": 0.380211,
   "vd_pred_log10": 0.398766,
   "vd_obs_log10": 0.20412,
   "spread_cl": 0.672445,
   "spread_vd": 0.437996,
   "auc_pred": 1754.148,
   "auc_obs": 416.667,
   "cmax_pred": 399.24,
   "cmax_obs": 625.0,
   "abs_error_cl": 0.624278,
   "abs_error_vd": 0.194646,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.2879,
   "pc": [
    0.0706,
    0.2884,
    -0.1901
   ]
  },
  {
   "inchikey": "VOXZDWNPVJITMN-ZBRFXRBCSA-N",
   "name": "Estradiol",
   "smiles": "C[C@]12CC[C@@H]3c4ccc(O)cc4CC[C@H]3[C@@H]1CC[C@@H]2O",
   "cl_pred_log10": -0.279148,
   "cl_obs_log10": 0.255273,
   "vd_pred_log10": 0.551997,
   "vd_obs_log10": 0.079181,
   "spread_cl": 0.741137,
   "spread_vd": 0.572168,
   "auc_pred": 1901.726,
   "auc_obs": 555.556,
   "cmax_pred": 280.545,
   "cmax_obs": 833.333,
   "abs_error_cl": 0.53442,
   "abs_error_vd": 0.472816,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.3793,
   "pc": [
    -0.1665,
    0.4561,
    0.5743
   ]
  },
  {
   "inchikey": "VTMVHDZWSFQSQP-VBNZEHGJSA-N",
   "name": "Dezocine",
   "smiles": "C[C@@]12CCCCC[C@@H](Cc3ccc(O)cc31)[C@@H]2N",
   "cl_pred_log10": -0.03649,
   "cl_obs_log10": 0.217484,
   "vd_pred_log10": 0.720274,
   "vd_obs_log10": 0.748188,
   "spread_cl": 0.431207,
   "spread_vd": 0.508349,
   "auc_pred": 1087.651,
   "auc_obs": 606.061,
   "cmax_pred": 190.426,
   "cmax_obs": 178.571,
   "abs_error_cl": 0.253974,
   "abs_error_vd": 0.027914,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.4259,
   "pc": [
    -0.0303,
    0.2148,
    0.3875
   ]
  },
  {
   "inchikey": "WFWLQNSHRPWKFK-UHFFFAOYSA-N",
   "name": "Tegafur",
   "smiles": "O=c1[nH]c(=O)n(C2CCCO2)cc1F",
   "cl_pred_log10": -0.619888,
   "cl_obs_log10": -1.244125,
   "vd_pred_log10": -0.089937,
   "vd_obs_log10": -0.207608,
   "spread_cl": 0.507313,
   "spread_vd": 0.445906,
   "auc_pred": 4167.618,
   "auc_obs": 17543.86,
   "cmax_pred": 1230.089,
   "cmax_obs": 1612.903,
   "abs_error_cl": 0.624237,
   "abs_error_vd": 0.117672,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.42,
   "pc": [
    -0.0673,
    0.0579,
    0.1036
   ]
  },
  {
   "inchikey": "WGYPAJVJMXQXTR-HCTXWKHPSA-N",
   "name": null,
   "smiles": "CC1C(=O)NC(Cc2ccc(F)cc2)C(=O)NCCCc2ccccc2O[C@H](C)CNC(C2CC2)C(=O)N1C",
   "cl_pred_log10": -0.691651,
   "cl_obs_log10": -2.221849,
   "vd_pred_log10": 0.092621,
   "vd_obs_log10": -1.0,
   "spread_cl": 0.729044,
   "spread_vd": 0.595848,
   "auc_pred": 4916.444,
   "auc_obs": 166666.667,
   "cmax_pred": 807.94,
   "cmax_obs": 10000.0,
   "abs_error_cl": 1.530198,
   "abs_error_vd": 1.092621,
   "covered_auc": false,
   "covered_cmax": false,
   "nn_tanimoto_train": 0.2551,
   "pc": [
    -0.0858,
    0.0518,
    -0.1132
   ]
  },
  {
   "inchikey": "WLGIWVFFGMPRLM-SLHNCBLASA-N",
   "name": null,
   "smiles": "C#C[C@]1(O)CC[C@H]2[C@@H]3CCc4cc(OS(=O)(=O)O)ccc4[C@H]3CC[C@@]21C",
   "cl_pred_log10": -0.738837,
   "cl_obs_log10": -0.549751,
   "vd_pred_log10": -0.210805,
   "vd_obs_log10": 0.361728,
   "spread_cl": 0.681711,
   "spread_vd": 0.573087,
   "auc_pred": 5480.709,
   "auc_obs": 3546.099,
   "cmax_pred": 1624.818,
   "cmax_obs": 434.783,
   "abs_error_cl": 0.189086,
   "abs_error_vd": 0.572533,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.3973,
   "pc": [
    -0.0745,
    0.4319,
    0.6688
   ]
  },
  {
   "inchikey": "WPNJAUFVNXKLIM-UHFFFAOYSA-N",
   "name": "Moxonidine",
   "smiles": "COc1nc(C)nc(Cl)c1NC1=NCCN1",
   "cl_pred_log10": -0.459803,
   "cl_obs_log10": -0.180456,
   "vd_pred_log10": 0.150809,
   "vd_obs_log10": 0.255273,
   "spread_cl": 0.507712,
   "spread_vd": 0.402381,
   "auc_pred": 2882.723,
   "auc_obs": 1515.152,
   "cmax_pred": 706.628,
   "cmax_obs": 555.556,
   "abs_error_cl": 0.279347,
   "abs_error_vd": 0.104463,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.3774,
   "pc": [
    -0.281,
    0.0693,
    -0.0956
   ]
  },
  {
   "inchikey": "XAGMUUZPGZWTRP-ZETCQYMHSA-N",
   "name": null,
   "smiles": "C[C@H]1COc2c(C3(N)CC3)c(F)cc3c(=O)c(C(=O)O)cn1c23",
   "cl_pred_log10": -0.776995,
   "cl_obs_log10": -0.53432,
   "vd_pred_log10": 0.027937,
   "vd_obs_log10": -0.167491,
   "spread_cl": 0.329162,
   "spread_vd": 0.408452,
   "auc_pred": 5984.049,
   "auc_obs": 3422.313,
   "cmax_pred": 937.697,
   "cmax_obs": 1470.588,
   "abs_error_cl": 0.242675,
   "abs_error_vd": 0.195428,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.629,
   "pc": [
    0.1374,
    -0.0401,
    0.0566
   ]
  },
  {
   "inchikey": "XAUDJQYHKZQPEU-KVQBGUIXSA-N",
   "name": "Decitabine",
   "smiles": "Nc1ncn([C@H]2C[C@H](O)[C@@H](CO)O2)c(=O)n1",
   "cl_pred_log10": -0.31214,
   "cl_obs_log10": 0.892095,
   "vd_pred_log10": -0.079207,
   "vd_obs_log10": 0.662758,
   "spread_cl": 0.418597,
   "spread_vd": 0.291922,
   "auc_pred": 2051.823,
   "auc_obs": 128.205,
   "cmax_pred": 1200.072,
   "cmax_obs": 217.391,
   "abs_error_cl": 1.204234,
   "abs_error_vd": 0.741965,
   "covered_auc": false,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.625,
   "pc": [
    0.2174,
    -0.1465,
    0.2013
   ]
  },
  {
   "inchikey": "XDDJGVMJFWAHJX-UHFFFAOYSA-N",
   "name": "Chlorazepate",
   "smiles": "O=C(O)C1N=C(c2ccccc2)c2cc(Cl)ccc2NC1=O",
   "cl_pred_log10": -1.016806,
   "cl_obs_log10": -1.180456,
   "vd_pred_log10": -0.729861,
   "vd_obs_log10": -0.69897,
   "spread_cl": 0.435723,
   "spread_vd": 0.291924,
   "auc_pred": 10394.559,
   "auc_obs": 15151.515,
   "cmax_pred": 5368.599,
   "cmax_obs": 5000.0,
   "abs_error_cl": 0.16365,
   "abs_error_vd": 0.030891,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.54,
   "pc": [
    -0.3493,
    0.17,
    -0.803
   ]
  },
  {
   "inchikey": "XDXDZDZNSLXDNA-TZNDIEGXSA-N",
   "name": "Idarubicin",
   "smiles": "CC(=O)[C@]1(O)Cc2c(O)c3c(c(O)c2[C@@H](O[C@H]2C[C@H](N)[C@H](O)[C@H](C)O2)C1)C(=O)c1ccccc1C3=O",
   "cl_pred_log10": -0.496507,
   "cl_obs_log10": 0.158362,
   "vd_pred_log10": 0.687016,
   "vd_obs_log10": 1.579784,
   "spread_cl": 0.555188,
   "spread_vd": 0.613843,
   "auc_pred": 3136.948,
   "auc_obs": 694.444,
   "cmax_pred": 205.581,
   "cmax_obs": 26.316,
   "abs_error_cl": 0.65487,
   "abs_error_vd": 0.892767,
   "covered_auc": true,
   "covered_cmax": false,
   "nn_tanimoto_train": 0.7143,
   "pc": [
    1.0,
    0.7891,
    -0.6953
   ]
  },
  {
   "inchikey": "XFALPSLJIHVRKE-GFCCVEGCSA-N",
   "name": "Tedizolid",
   "smiles": "Cn1nnc(-c2ccc(-c3ccc(N4C[C@H](CO)OC4=O)cc3F)cn2)n1",
   "cl_pred_log10": -0.837159,
   "cl_obs_log10": -1.146302,
   "vd_pred_log10": 0.050004,
   "vd_obs_log10": -0.040959,
   "spread_cl": 0.710011,
   "spread_vd": 0.475368,
   "auc_pred": 6873.205,
   "auc_obs": 14005.602,
   "cmax_pred": 891.243,
   "cmax_obs": 1098.901,
   "abs_error_cl": 0.309142,
   "abs_error_vd": 0.090963,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.3429,
   "pc": [
    0.1463,
    -0.1194,
    -0.294
   ]
  },
  {
   "inchikey": "XIQVNETUBQGFHX-UHFFFAOYSA-N",
   "name": "Oxybutynin",
   "smiles": "CCN(CC)CC#CCOC(=O)C(O)(c1ccccc1)C1CCCCC1",
   "cl_pred_log10": -0.390911,
   "cl_obs_log10": -0.514279,
   "vd_pred_log10": 0.336055,
   "vd_obs_log10": -0.070581,
   "spread_cl": 0.457268,
   "spread_vd": 0.56067,
   "auc_pred": 2459.865,
   "auc_obs": 3267.974,
   "cmax_pred": 461.259,
   "cmax_obs": 1176.471,
   "abs_error_cl": 0.123367,
   "abs_error_vd": 0.406636,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.339,
   "pc": [
    -0.0691,
    0.0588,
    0.3244
   ]
  },
  {
   "inchikey": "XJFMHMFFBSOEPR-DNZQAUTHSA-N",
   "name": null,
   "smiles": "Nc1nc(N/N=C/C2CCCCC2)nc2c1ncn2[C@@H]1O[C@H](CO)[C@@H](O)[C@H]1O",
   "cl_pred_log10": -0.526374,
   "cl_obs_log10": 0.332034,
   "vd_pred_log10": 0.126276,
   "vd_obs_log10": -0.39794,
   "spread_cl": 0.53685,
   "spread_vd": 0.602736,
   "auc_pred": 3360.267,
   "auc_obs": 465.549,
   "cmax_pred": 747.694,
   "cmax_obs": 2500.0,
   "abs_error_cl": 0.858408,
   "abs_error_vd": 0.524216,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.5469,
   "pc": [
    0.1989,
    -0.2538,
    0.5434
   ]
  },
  {
   "inchikey": "XKFTZKGMDDZMJI-UHFFFAOYSA-N",
   "name": "Danusertib",
   "smiles": "COC(C(=O)N1Cc2[nH]nc(NC(=O)c3ccc(N4CCN(C)CC4)cc3)c2C1)c1ccccc1",
   "cl_pred_log10": -0.557286,
   "cl_obs_log10": -0.436519,
   "vd_pred_log10": 0.281244,
   "vd_obs_log10": 0.39794,
   "spread_cl": 0.54527,
   "spread_vd": 0.558621,
   "auc_pred": 3608.159,
   "auc_obs": 2732.24,
   "cmax_pred": 523.306,
   "cmax_obs": 400.0,
   "abs_error_cl": 0.120767,
   "abs_error_vd": 0.116696,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.2576,
   "pc": [
    -0.0868,
    -0.1767,
    -0.292
   ]
  },
  {
   "inchikey": "XMYKNCNAZKMVQN-UHFFFAOYSA-N",
   "name": null,
   "smiles": "NC(=S)NN=Cc1ncccc1N",
   "cl_pred_log10": -0.403405,
   "cl_obs_log10": -0.798603,
   "vd_pred_log10": 0.187278,
   "vd_obs_log10": -0.387216,
   "spread_cl": 0.479142,
   "spread_vd": 0.510165,
   "auc_pred": 2531.656,
   "auc_obs": 6289.308,
   "cmax_pred": 649.713,
   "cmax_obs": 2439.024,
   "abs_error_cl": 0.395198,
   "abs_error_vd": 0.574494,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.2075,
   "pc": [
    -0.2809,
    -0.1011,
    0.0254
   ]
  },
  {
   "inchikey": "XUCIJNAGGSZNQT-UUGBRMIUSA-N",
   "name": null,
   "smiles": "N#C[C@@H](O[C@@H]1O[C@H](CO[C@@H]2O[C@H](CO)[C@@H](O)[C@H](O)[C@H]2O)[C@@H](O)[C@H](O)[C@H]1O)c1ccccc1",
   "cl_pred_log10": -0.781157,
   "cl_obs_log10": -0.947691,
   "vd_pred_log10": -0.457376,
   "vd_obs_log10": -0.677781,
   "spread_cl": 0.459303,
   "spread_vd": 0.477589,
   "auc_pred": 6041.669,
   "auc_obs": 8865.248,
   "cmax_pred": 2866.656,
   "cmax_obs": 4761.905,
   "abs_error_cl": 0.166534,
   "abs_error_vd": 0.220405,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.2603,
   "pc": [
    0.0952,
    0.1725,
    0.2236
   ]
  },
  {
   "inchikey": "XWLUWCNOOVRFPX-UHFFFAOYSA-N",
   "name": "Fosphenytoin",
   "smiles": "O=C1NC(c2ccccc2)(c2ccccc2)C(=O)N1COP(=O)(O)O",
   "cl_pred_log10": -0.497325,
   "cl_obs_log10": -0.677781,
   "vd_pred_log10": -0.324976,
   "vd_obs_log10": -1.221849,
   "spread_cl": 0.490383,
   "spread_vd": 0.52071,
   "auc_pred": 3142.856,
   "auc_obs": 4761.905,
   "cmax_pred": 2113.372,
   "cmax_obs": 16666.667,
   "abs_error_cl": 0.180456,
   "abs_error_vd": 0.896873,
   "covered_auc": true,
   "covered_cmax": false,
   "nn_tanimoto_train": 0.2766,
   "pc": [
    -0.1918,
    0.0564,
    -0.0989
   ]
  },
  {
   "inchikey": "XXVLKDRPHSFIIB-UHFFFAOYSA-N",
   "name": "Mitonafide",
   "smiles": "CN(C)CCN1C(=O)c2cccc3cc([N+](=O)[O-])cc(c23)C1=O",
   "cl_pred_log10": -0.317243,
   "cl_obs_log10": 0.317227,
   "vd_pred_log10": 0.128377,
   "vd_obs_log10": 1.053078,
   "spread_cl": 0.622612,
   "spread_vd": 0.542484,
   "auc_pred": 2076.074,
   "auc_obs": 481.696,
   "cmax_pred": 744.085,
   "cmax_obs": 88.496,
   "abs_error_cl": 0.63447,
   "abs_error_vd": 0.924701,
   "covered_auc": true,
   "covered_cmax": false,
   "nn_tanimoto_train": 0.2462,
   "pc": [
    -0.2869,
    0.1749,
    -0.4495
   ]
  },
  {
   "inchikey": "XZMCDFZZKTWFGF-UHFFFAOYSA-N",
   "name": "Cyanamide",
   "smiles": "N#CN",
   "cl_pred_log10": -0.438551,
   "cl_obs_log10": 0.0086,
   "vd_pred_log10": -0.188833,
   "vd_obs_log10": -0.107905,
   "spread_cl": 0.332888,
   "spread_vd": 0.373013,
   "auc_pred": 2745.052,
   "auc_obs": 980.392,
   "cmax_pred": 1544.66,
   "cmax_obs": 1282.051,
   "abs_error_cl": 0.447151,
   "abs_error_vd": 0.080928,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.0938,
   "pc": [
    -0.2554,
    0.0783,
    0.2269
   ]
  },
  {
   "inchikey": "YEZNLOUZAIOMLT-UHFFFAOYSA-N",
   "name": "Tolfenamic acid",
   "smiles": "Cc1c(Cl)cccc1Nc1ccccc1C(=O)O",
   "cl_pred_log10": -0.839061,
   "cl_obs_log10": -0.8471,
   "vd_pred_log10": -0.587674,
   "vd_obs_log10": -0.79588,
   "spread_cl": 0.464739,
   "spread_vd": 0.566617,
   "auc_pred": 6903.367,
   "auc_obs": 7032.349,
   "cmax_pred": 3869.669,
   "cmax_obs": 6250.0,
   "abs_error_cl": 0.008039,
   "abs_error_vd": 0.208206,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.3415,
   "pc": [
    -0.2902,
    0.0422,
    -0.1161
   ]
  },
  {
   "inchikey": "YGCQFKVNIBDJFW-SFHVURJKSA-N",
   "name": null,
   "smiles": "Oc1cc2c(cc1O)[C@H](Cc1cccc3ccccc13)NCC2",
   "cl_pred_log10": 0.058433,
   "cl_obs_log10": 0.971276,
   "vd_pred_log10": 0.300829,
   "vd_obs_log10": 0.037426,
   "spread_cl": 0.499275,
   "spread_vd": 0.551492,
   "auc_pred": 874.111,
   "auc_obs": 106.838,
   "cmax_pred": 500.231,
   "cmax_obs": 917.431,
   "abs_error_cl": 0.912842,
   "abs_error_vd": 0.263402,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.2113,
   "pc": [
    -0.2722,
    0.2554,
    0.0575
   ]
  },
  {
   "inchikey": "YGWHMSNGVVTUIT-MHVVMCNISA-N",
   "name": null,
   "smiles": "COc1cccc2c1[C@H](CO)N1[C@H](C#N)[C@@H]3CC(C(=O)O)[C@H]([C@@H]1C2)N3C",
   "cl_pred_log10": -0.448691,
   "cl_obs_log10": -0.736127,
   "vd_pred_log10": -0.332656,
   "vd_obs_log10": -0.638272,
   "spread_cl": 0.491707,
   "spread_vd": 0.510859,
   "auc_pred": 2809.898,
   "auc_obs": 5446.623,
   "cmax_pred": 2151.078,
   "cmax_obs": 4347.826,
   "abs_error_cl": 0.287437,
   "abs_error_vd": 0.305616,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.2381,
   "pc": [
    0.2491,
    0.1731,
    0.0876
   ]
  },
  {
   "inchikey": "YHXISWVBGDMDLQ-UHFFFAOYSA-N",
   "name": "Moclobemide",
   "smiles": "O=C(NCCN1CCOCC1)c1ccc(Cl)cc1",
   "cl_pred_log10": -0.577617,
   "cl_obs_log10": -0.221849,
   "vd_pred_log10": 0.203445,
   "vd_obs_log10": 0.041393,
   "spread_cl": 0.424852,
   "spread_vd": 0.463644,
   "auc_pred": 3781.087,
   "auc_obs": 1666.667,
   "cmax_pred": 625.972,
   "cmax_obs": 909.091,
   "abs_error_cl": 0.355768,
   "abs_error_vd": 0.162052,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.3409,
   "pc": [
    -0.2355,
    -0.0355,
    -0.1237
   ]
  },
  {
   "inchikey": "YOVRGSHRZRJTLZ-HZPDHXFCSA-N",
   "name": null,
   "smiles": "CCCCCc1cc(O)c2c(c1)OC(C)(C)[C@@H]1CCC(C(=O)O)=C[C@@H]21",
   "cl_pred_log10": -0.677542,
   "cl_obs_log10": -1.142668,
   "vd_pred_log10": -0.419111,
   "vd_obs_log10": 0.10721,
   "spread_cl": 0.644058,
   "spread_vd": 0.39097,
   "auc_pred": 4759.286,
   "auc_obs": 13888.889,
   "cmax_pred": 2624.891,
   "cmax_obs": 781.25,
   "abs_error_cl": 0.465126,
   "abs_error_vd": 0.526321,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.3165,
   "pc": [
    0.071,
    0.1061,
    0.6779
   ]
  },
  {
   "inchikey": "YTHKMAIVPFVDNU-GPTWTFMPSA-N",
   "name": null,
   "smiles": "C=C1CC[C@@H]2[C@](C)(COC(=O)CCC(=O)O)[C@H](OC(=O)CCC(=O)O)CC[C@@]2(C)[C@@H]1/C=C/C1=CCOC1=O",
   "cl_pred_log10": -0.438115,
   "cl_obs_log10": -0.920819,
   "vd_pred_log10": -0.29277,
   "vd_obs_log10": -0.886057,
   "spread_cl": 0.628835,
   "spread_vd": 0.485182,
   "auc_pred": 2742.303,
   "auc_obs": 8333.333,
   "cmax_pred": 1962.32,
   "cmax_obs": 7692.308,
   "abs_error_cl": 0.482703,
   "abs_error_vd": 0.593287,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.2527,
   "pc": [
    0.1778,
    0.0719,
    0.5207
   ]
  },
  {
   "inchikey": "YWXYYJSYQOXTPL-JGWLITMVSA-N",
   "name": null,
   "smiles": "O=[N+]([O-])O[C@H]1CO[C@H]2[C@@H]1OC[C@H]2O",
   "cl_pred_log10": -0.790277,
   "cl_obs_log10": -0.429457,
   "vd_pred_log10": -0.174552,
   "vd_obs_log10": -0.065502,
   "spread_cl": 0.400434,
   "spread_vd": 0.317521,
   "auc_pred": 6169.886,
   "auc_obs": 2688.172,
   "cmax_pred": 1494.694,
   "cmax_obs": 1162.791,
   "abs_error_cl": 0.36082,
   "abs_error_vd": 0.109051,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.2647,
   "pc": [
    0.0758,
    0.0566,
    0.3815
   ]
  },
  {
   "inchikey": "YWXYYJSYQOXTPL-SLPGGIOYSA-N",
   "name": "Isosorbide mononitrate",
   "smiles": "O=[N+]([O-])O[C@@H]1CO[C@H]2[C@@H]1OC[C@@H]2O",
   "cl_pred_log10": -0.72917,
   "cl_obs_log10": -0.920819,
   "vd_pred_log10": -0.175899,
   "vd_obs_log10": -0.154902,
   "spread_cl": 0.444387,
   "spread_vd": 0.318142,
   "auc_pred": 5360.059,
   "auc_obs": 8333.333,
   "cmax_pred": 1499.338,
   "cmax_obs": 1428.571,
   "abs_error_cl": 0.191649,
   "abs_error_vd": 0.020997,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.2051,
   "pc": [
    0.0356,
    0.0513,
    0.4107
   ]
  },
  {
   "inchikey": "YZOQZEXYFLXNKA-UHFFFAOYSA-N",
   "name": "852A",
   "smiles": "CCc1nc2c(N)nc3ccccc3c2n1CCCCNS(C)(=O)=O",
   "cl_pred_log10": -0.712613,
   "cl_obs_log10": -0.335358,
   "vd_pred_log10": -0.03336,
   "vd_obs_log10": 0.491362,
   "spread_cl": 0.575555,
   "spread_vd": 0.602228,
   "auc_pred": 5159.564,
   "auc_obs": 2164.502,
   "cmax_pred": 1079.841,
   "cmax_obs": 322.581,
   "abs_error_cl": 0.377255,
   "abs_error_vd": 0.524722,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.2639,
   "pc": [
    -0.2567,
    -0.1517,
    -0.1175
   ]
  },
  {
   "inchikey": "ZAFYATHCZYHLPB-UHFFFAOYSA-N",
   "name": "Zolpidem",
   "smiles": "Cc1ccc(-c2nc3ccc(C)cn3c2CC(=O)N(C)C)cc1",
   "cl_pred_log10": -0.592669,
   "cl_obs_log10": -0.58838,
   "vd_pred_log10": 0.120936,
   "vd_obs_log10": -0.267606,
   "spread_cl": 0.574878,
   "spread_vd": 0.409889,
   "auc_pred": 3914.439,
   "auc_obs": 3875.969,
   "cmax_pred": 756.944,
   "cmax_obs": 1851.852,
   "abs_error_cl": 0.004289,
   "abs_error_vd": 0.388542,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.2258,
   "pc": [
    -0.1657,
    -0.1386,
    0.0048
   ]
  },
  {
   "inchikey": "ZBBHBTPTTSWHBA-UHFFFAOYSA-N",
   "name": "Nicardipine",
   "smiles": "COC(=O)C1=C(C)NC(C)=C(C(=O)OCCN(C)Cc2ccccc2)C1c1cccc([N+](=O)[O-])c1",
   "cl_pred_log10": -0.379871,
   "cl_obs_log10": -0.180456,
   "vd_pred_log10": 0.299675,
   "vd_obs_log10": 0.0,
   "spread_cl": 0.460595,
   "spread_vd": 0.564262,
   "auc_pred": 2398.118,
   "auc_obs": 1515.152,
   "cmax_pred": 501.562,
   "cmax_obs": 1000.0,
   "abs_error_cl": 0.199415,
   "abs_error_vd": 0.299675,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.6133,
   "pc": [
    -0.0468,
    0.034,
    0.3507
   ]
  },
  {
   "inchikey": "ZCGOMHNNNFPNMX-YHYDXASRSA-N",
   "name": null,
   "smiles": "C[C@@H]1CN(C2CCC(C#N)(c3ccc(F)cc3)CC2)CC[C@]1(C(=O)O)c1ccccc1",
   "cl_pred_log10": -0.612478,
   "cl_obs_log10": -1.58838,
   "vd_pred_log10": -0.474162,
   "vd_obs_log10": 0.068186,
   "spread_cl": 0.561018,
   "spread_vd": 0.356706,
   "auc_pred": 4097.11,
   "auc_obs": 38759.69,
   "cmax_pred": 2979.626,
   "cmax_obs": 854.701,
   "abs_error_cl": 0.975903,
   "abs_error_vd": 0.542348,
   "covered_auc": false,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.3108,
   "pc": [
    0.1136,
    0.0486,
    -0.0389
   ]
  },
  {
   "inchikey": "ZJJXGWJIGJFDTL-UHFFFAOYSA-N",
   "name": "Glipizide",
   "smiles": "Cc1cnc(C(=O)NCCc2ccc(S(=O)(=O)NC(=O)NC3CCCCC3)cc2)cn1",
   "cl_pred_log10": -1.469723,
   "cl_obs_log10": -1.473661,
   "vd_pred_log10": -0.512257,
   "vd_obs_log10": -0.79588,
   "spread_cl": 0.433618,
   "spread_vd": 0.512795,
   "auc_pred": 29493.291,
   "auc_obs": 29761.905,
   "cmax_pred": 3252.795,
   "cmax_obs": 6250.0,
   "abs_error_cl": 0.003937,
   "abs_error_vd": 0.283623,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.5857,
   "pc": [
    -0.0899,
    -0.3024,
    0.4216
   ]
  },
  {
   "inchikey": "ZJKNESGOIKRXQY-UHFFFAOYSA-N",
   "name": "Enoximone",
   "smiles": "CSc1ccc(C(=O)c2[nH]c(=O)[nH]c2C)cc1",
   "cl_pred_log10": -0.645344,
   "cl_obs_log10": 0.059185,
   "vd_pred_log10": 0.014601,
   "vd_obs_log10": 0.170262,
   "spread_cl": 0.607749,
   "spread_vd": 0.468619,
   "auc_pred": 4419.206,
   "auc_obs": 872.6,
   "cmax_pred": 966.938,
   "cmax_obs": 675.676,
   "abs_error_cl": 0.704529,
   "abs_error_vd": 0.155661,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.2308,
   "pc": [
    -0.1806,
    -0.0041,
    0.1136
   ]
  },
  {
   "inchikey": "ZKIAIYBUSXZPLP-UHFFFAOYSA-N",
   "name": "Brexpiprazole",
   "smiles": "O=c1ccc2ccc(OCCCCN3CCN(c4cccc5sccc45)CC3)cc2[nH]1",
   "cl_pred_log10": -0.639956,
   "cl_obs_log10": -1.69037,
   "vd_pred_log10": 0.607675,
   "vd_obs_log10": 0.164353,
   "spread_cl": 0.648009,
   "spread_vd": 0.449615,
   "auc_pred": 4364.717,
   "auc_obs": 49019.608,
   "cmax_pred": 246.789,
   "cmax_obs": 684.932,
   "abs_error_cl": 1.050414,
   "abs_error_vd": 0.443322,
   "covered_auc": false,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.4342,
   "pc": [
    -0.2128,
    -0.1861,
    -0.4467
   ]
  },
  {
   "inchikey": "ZKZFPRUSWCYSGT-UHFFFAOYSA-N",
   "name": "Mazapertine",
   "smiles": "CC(C)Oc1ccccc1N1CCN(Cc2cccc(C(=O)N3CCCCC3)c2)CC1",
   "cl_pred_log10": -0.551868,
   "cl_obs_log10": -0.431564,
   "vd_pred_log10": 0.411571,
   "vd_obs_log10": 0.187521,
   "spread_cl": 0.43664,
   "spread_vd": 0.517531,
   "auc_pred": 3563.429,
   "auc_obs": 2701.243,
   "cmax_pred": 387.64,
   "cmax_obs": 649.351,
   "abs_error_cl": 0.120305,
   "abs_error_vd": 0.224051,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.3026,
   "pc": [
    -0.1457,
    0.0594,
    -0.0506
   ]
  },
  {
   "inchikey": "ZSCDBOWYZJWBIY-UHFFFAOYSA-N",
   "name": "Trimipramine",
   "smiles": "CC(CN(C)C)CN1c2ccccc2CCc2ccccc21",
   "cl_pred_log10": -0.255313,
   "cl_obs_log10": -0.017729,
   "vd_pred_log10": 0.953432,
   "vd_obs_log10": 1.20412,
   "spread_cl": 0.288523,
   "spread_vd": 0.33449,
   "auc_pred": 1800.168,
   "auc_obs": 1041.667,
   "cmax_pred": 111.319,
   "cmax_obs": 62.5,
   "abs_error_cl": 0.237584,
   "abs_error_vd": 0.250688,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.46,
   "pc": [
    -0.4033,
    0.136,
    -0.1144
   ]
  },
  {
   "inchikey": "ZVYVPGLRVWUPMP-FYSMJZIKSA-N",
   "name": null,
   "smiles": "CC[C@@]1(O)C(=O)OCc2c1cc1n(c2=O)Cc2c-1nc1cc(F)c(C)c3c1c2[C@@H](N)CC3",
   "cl_pred_log10": -0.50322,
   "cl_obs_log10": -1.239578,
   "vd_pred_log10": 0.257216,
   "vd_obs_log10": -0.356547,
   "spread_cl": 0.512951,
   "spread_vd": 0.511817,
   "auc_pred": 3185.811,
   "auc_obs": 17361.111,
   "cmax_pred": 553.076,
   "cmax_obs": 2272.727,
   "abs_error_cl": 0.736358,
   "abs_error_vd": 0.613763,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.4831,
   "pc": [
    0.2793,
    0.1121,
    0.1851
   ]
  },
  {
   "inchikey": "ZWAOHEXOSAUJHY-ZIYNGMLESA-N",
   "name": null,
   "smiles": "C[C@H]1O[C@@H](n2cc(F)c(=O)[nH]c2=O)[C@H](O)[C@@H]1O",
   "cl_pred_log10": -0.699628,
   "cl_obs_log10": -0.180456,
   "vd_pred_log10": -0.213655,
   "vd_obs_log10": -0.552842,
   "spread_cl": 0.49327,
   "spread_vd": 0.324012,
   "auc_pred": 5007.584,
   "auc_obs": 1515.152,
   "cmax_pred": 1635.516,
   "cmax_obs": 3571.429,
   "abs_error_cl": 0.519172,
   "abs_error_vd": 0.339187,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.6591,
   "pc": [
    0.13,
    0.0785,
    0.187
   ]
  },
  {
   "inchikey": "ZWWMORYUMARKSF-UHFFFAOYSA-N",
   "name": null,
   "smiles": "C[N+](C)(O)CCCN1c2ccccc2CCc2ccccc21",
   "cl_pred_log10": -0.239937,
   "cl_obs_log10": -0.142668,
   "vd_pred_log10": 0.708725,
   "vd_obs_log10": 0.278754,
   "spread_cl": 0.328567,
   "spread_vd": 0.517472,
   "auc_pred": 1737.55,
   "auc_obs": 1388.889,
   "cmax_pred": 195.558,
   "cmax_obs": 526.316,
   "abs_error_cl": 0.09727,
   "abs_error_vd": 0.429971,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.3333,
   "pc": [
    -0.3433,
    0.175,
    -0.1504
   ]
  },
  {
   "inchikey": "ZYEPZINLLPPBMI-SFHVURJKSA-N",
   "name": null,
   "smiles": "CC[N+]1(CC)CCC(=C(c2ccccc2)c2ccccc2)[C@@H]1C",
   "cl_pred_log10": -0.287428,
   "cl_obs_log10": -0.124939,
   "vd_pred_log10": 0.735094,
   "vd_obs_log10": 0.271842,
   "spread_cl": 0.368991,
   "spread_vd": 0.537161,
   "auc_pred": 1938.331,
   "auc_obs": 1333.333,
   "cmax_pred": 184.037,
   "cmax_obs": 534.759,
   "abs_error_cl": 0.162489,
   "abs_error_vd": 0.463252,
   "covered_auc": true,
   "covered_cmax": true,
   "nn_tanimoto_train": 0.2258,
   "pc": [
    -0.1295,
    0.1092,
    0.148
   ]
  }
 ],
 "rack": [
  "OGHNVEJMJSYVRP-UHFFFAOYSA-N",
  "LNZMRLHZGOBKAN-UHFFFAOYSA-N",
  "STQGQHZAVUOBTE-VGBVRHCVSA-N",
  "AHZBEVXBKNYXPU-UHFFFAOYSA-N",
  "ZJKNESGOIKRXQY-UHFFFAOYSA-N",
  "XWLUWCNOOVRFPX-UHFFFAOYSA-N",
  "ZJJXGWJIGJFDTL-UHFFFAOYSA-N",
  "KJONHKAYOJNZEC-UHFFFAOYSA-N",
  "OYKZKGBMHATGTA-UHFFFAOYSA-N",
  "CGMJQQJSWIRRRL-UHFFFAOYSA-N",
  "IVVNZDGDKPTYHK-SNVBAGLBSA-N",
  "KQKPFRSPSRPDEB-UHFFFAOYSA-N",
  "LIRYPHYGHXZJBZ-UHFFFAOYSA-N",
  "BPQMGSKTAYIVFO-UHFFFAOYSA-N"
 ],
 "named": [
  "YZOQZEXYFLXNKA-UHFFFAOYSA-N",
  "AFCGFAGUEYAMAO-UHFFFAOYSA-N",
  "SUPKOOSCJHTBAH-UHFFFAOYSA-N",
  "JSWZEAMFRNKZNL-UHFFFAOYSA-N",
  "HTIQEAQVCYTUBX-UHFFFAOYSA-N",
  "UPALIKSFLSVKIS-UHFFFAOYSA-N",
  "REYFJDPCWQRWAA-UHFFFAOYSA-N",
  "VMWNQDUVQKEIOC-CYBMUJFWSA-N",
  "NMUSYJAQQFHJEW-KVTDHHQDSA-N",
  "NWIUTZDMDHAVTP-UHFFFAOYSA-N",
  "GJPICJJJRGTNOD-UHFFFAOYSA-N",
  "ZKIAIYBUSXZPLP-UHFFFAOYSA-N",
  "RXOVOXFAAGIKDQ-UHFFFAOYSA-N",
  "QHMBSVQNZZTUGM-ZWKOTPCHSA-N",
  "OGHNVEJMJSYVRP-UHFFFAOYSA-N",
  "LNZMRLHZGOBKAN-UHFFFAOYSA-N",
  "XDDJGVMJFWAHJX-UHFFFAOYSA-N",
  "VHFVKMTVMIZMIK-UHFFFAOYSA-N",
  "KPBZROQVTHLCDU-UHFFFAOYSA-N",
  "GDLIGKIOYRNHDA-UHFFFAOYSA-N",
  "DGBIGWXXNGSACT-UHFFFAOYSA-N",
  "GJSURZIOUXUGAL-UHFFFAOYSA-N",
  "KTEIFNKAUNYNJU-GFCCVEGCSA-N",
  "XZMCDFZZKTWFGF-UHFFFAOYSA-N",
  "NUKYPUAOHBNCPY-UHFFFAOYSA-N",
  "XKFTZKGMDDZMJI-UHFFFAOYSA-N",
  "MQJKPEGWNLWLTK-UHFFFAOYSA-N",
  "STQGQHZAVUOBTE-VGBVRHCVSA-N",
  "XAUDJQYHKZQPEU-KVQBGUIXSA-N",
  "BOFQWVMAQOTZIW-UHFFFAOYSA-N",
  "DYDCPNMLZGFQTM-UHFFFAOYSA-N",
  "CHIFCDOIPRCHCF-UHFFFAOYSA-N",
  "HCYAFALTSJYZDH-UHFFFAOYSA-N",
  "AKPLHCDWDRPJGD-UHFFFAOYSA-N",
  "BMKDZUISNHGIBY-ZETCQYMHSA-N",
  "VTMVHDZWSFQSQP-VBNZEHGJSA-N",
  "AAOVKJBEBIDNHE-UHFFFAOYSA-N",
  "DCOPUUMXTXDBNB-UHFFFAOYSA-N",
  "AHZBEVXBKNYXPU-UHFFFAOYSA-N",
  "AOJJSUZBOXZQNB-TZSSRYMLSA-N",
  "CYQFCXCEBYINGO-IAGOWNOFSA-N",
  "PWVXXGRKLHYWKM-LJQANCHMSA-N",
  "ZJKNESGOIKRXQY-UHFFFAOYSA-N",
  "AOJJSUZBOXZQNB-VTZDEGQISA-N",
  "VOXZDWNPVJITMN-ZBRFXRBCSA-N",
  "ADFOJJHRTBFFOF-RBRWEJTLSA-N",
  "BFPYWIDHMRZLRN-SLHNCBLASA-N",
  "UUMGNNQOCVDZDG-UHFFFAOYSA-N",
  "RZTAMFZIAATZDJ-UHFFFAOYSA-N",
  "PPTYJKAXVCCBDU-UHFFFAOYSA-N",
  "XWLUWCNOOVRFPX-UHFFFAOYSA-N",
  "ZJJXGWJIGJFDTL-UHFFFAOYSA-N",
  "LNEPOXFFQSENCJ-UHFFFAOYSA-N",
  "UYXAWHWODHRRMR-UHFFFAOYSA-N",
  "ROTCPJFWLNDKHU-UHFFFAOYSA-N",
  "QHSMEGADRFZVNE-UHFFFAOYSA-N",
  "XDXDZDZNSLXDNA-TZNDIEGXSA-N",
  "HPMRFMKYPGXPEP-UHFFFAOYSA-N",
  "SQKXYSGRELMAAU-UHFFFAOYSA-N",
  "BCGWQEUPMDMJNV-UHFFFAOYSA-N",
  "QRXWMOHMRWLFEY-UHFFFAOYSA-N",
  "MOYKHGMNXAOIAT-JGWLITMVSA-N",
  "YWXYYJSYQOXTPL-SLPGGIOYSA-N",
  "FPCCSQOGAWCVBH-UHFFFAOYSA-N",
  "JTEGQNOMFQHVDC-NKWVEPMBSA-N",
  "PVCULFYROUOVGJ-UHFFFAOYSA-N",
  "BMPDWHIDQYTSHX-UHFFFAOYSA-N",
  "FJIKWRGCXUCUIG-UHFFFAOYSA-N",
  "ZKZFPRUSWCYSGT-UHFFFAOYSA-N",
  "DRLFMBDRBRZALE-UHFFFAOYSA-N",
  "LXNHXLLTXMVWPM-UHFFFAOYSA-N",
  "FBOZXECLQNJBKD-UHFFFAOYSA-N",
  "DDLIGBOFAVUZHB-UHFFFAOYSA-N",
  "XXVLKDRPHSFIIB-UHFFFAOYSA-N",
  "YHXISWVBGDMDLQ-UHFFFAOYSA-N",
  "WPNJAUFVNXKLIM-UHFFFAOYSA-N",
  "RGPDEAGGEXEMMM-UHFFFAOYSA-N",
  "ZBBHBTPTTSWHBA-UHFFFAOYSA-N",
  "LBHIOVVIQHSOQN-UHFFFAOYSA-N",
  "HYIMSNHJOBLJNT-UHFFFAOYSA-N",
  "UIAGMCDKSXEBJQ-UHFFFAOYSA-N",
  "VKQFCGNPDRICFG-UHFFFAOYSA-N",
  "KJONHKAYOJNZEC-UHFFFAOYSA-N",
  "PVHUJELLJLJGLN-UHFFFAOYSA-N",
  "COUYJEVMBVSIHV-SFHVURJKSA-N",
  "XIQVNETUBQGFHX-UHFFFAOYSA-N",
  "OYKZKGBMHATGTA-UHFFFAOYSA-N",
  "BPKAHTKRCLCHEA-UBFJEZKGSA-N",
  "DZVPGIORVGSQMC-UHFFFAOYSA-N",
  "CGMJQQJSWIRRRL-UHFFFAOYSA-N",
  "CXOFVDLJLONNDW-UHFFFAOYSA-N",
  "USCSJAIWXWYTEH-UHFFFAOYSA-N",
  "IVVNZDGDKPTYHK-SNVBAGLBSA-N",
  "JZQKKSLKJUAGIC-UHFFFAOYSA-N",
  "RMHMFHUVIITRHF-UHFFFAOYSA-N",
  "OQGWJZOWLHWFME-UHFFFAOYSA-N",
  "RCSLUNOLLUVOOG-NSHDSACASA-N",
  "LZPZPHGJDAGEJZ-AKAIJSEGSA-N",
  "IIDJRNMFWXDHID-UHFFFAOYSA-N",
  "JUQLTPCYUFPYKE-UHFFFAOYSA-N",
  "BNRNXUUZRGQAQC-UHFFFAOYSA-N",
  "KQKPFRSPSRPDEB-UHFFFAOYSA-N",
  "XFALPSLJIHVRKE-GFCCVEGCSA-N",
  "WFWLQNSHRPWKFK-UHFFFAOYSA-N",
  "IUJDSEJGGMCXSG-UHFFFAOYSA-N",
  "YEZNLOUZAIOMLT-UHFFFAOYSA-N",
  "LIRYPHYGHXZJBZ-UHFFFAOYSA-N",
  "ZSCDBOWYZJWBIY-UHFFFAOYSA-N",
  "SECKRCOLJRRGGV-UHFFFAOYSA-N",
  "PNVNVHUZROJLTJ-UHFFFAOYSA-N",
  "BPQMGSKTAYIVFO-UHFFFAOYSA-N",
  "NUQZXROIVGBRGR-UHFFFAOYSA-N",
  "QSAHHFJAWATNBG-UHFFFAOYSA-N",
  "HBOMLICNUCNMMY-XLPZGREQSA-N",
  "ULSDMUVEXKOYBU-ZDUSSCGKSA-N",
  "ZAFYATHCZYHLPB-UHFFFAOYSA-N"
 ],
 "conformers": {
  "YZOQZEXYFLXNKA-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 0.017,
     "y": 4.109,
     "z": 1.321
    },
    {
     "el": "C",
     "x": 0.559,
     "y": 2.721,
     "z": 1.013
    },
    {
     "el": "C",
     "x": -0.521,
     "y": 1.742,
     "z": 0.661
    },
    {
     "el": "N",
     "x": -1.813,
     "y": 1.951,
     "z": 0.785
    },
    {
     "el": "C",
     "x": -2.427,
     "y": 0.792,
     "z": 0.367
    },
    {
     "el": "C",
     "x": -3.807,
     "y": 0.505,
     "z": 0.311
    },
    {
     "el": "N",
     "x": -4.778,
     "y": 1.414,
     "z": 0.719
    },
    {
     "el": "N",
     "x": -4.224,
     "y": -0.679,
     "z": -0.183
    },
    {
     "el": "C",
     "x": -3.335,
     "y": -1.594,
     "z": -0.593
    },
    {
     "el": "C",
     "x": -3.834,
     "y": -2.794,
     "z": -1.077
    },
    {
     "el": "C",
     "x": -2.998,
     "y": -3.815,
     "z": -1.537
    },
    {
     "el": "C",
     "x": -1.622,
     "y": -3.641,
     "z": -1.518
    },
    {
     "el": "C",
     "x": -1.082,
     "y": -2.449,
     "z": -1.037
    },
    {
     "el": "C",
     "x": -1.927,
     "y": -1.416,
     "z": -0.567
    },
    {
     "el": "C",
     "x": -1.494,
     "y": -0.156,
     "z": -0.056
    },
    {
     "el": "N",
     "x": -0.279,
     "y": 0.471,
     "z": 0.165
    },
    {
     "el": "C",
     "x": 1.052,
     "y": -0.074,
     "z": -0.055
    },
    {
     "el": "C",
     "x": 1.507,
     "y": 0.094,
     "z": -1.506
    },
    {
     "el": "C",
     "x": 2.814,
     "y": -0.633,
     "z": -1.844
    },
    {
     "el": "C",
     "x": 4.06,
     "y": 0.001,
     "z": -1.228
    },
    {
     "el": "N",
     "x": 4.156,
     "y": -0.361,
     "z": 0.186
    },
    {
     "el": "S",
     "x": 4.75,
     "y": 0.758,
     "z": 1.286
    },
    {
     "el": "C",
     "x": 6.428,
     "y": 0.993,
     "z": 0.732
    },
    {
     "el": "O",
     "x": 4.784,
     "y": 0.074,
     "z": 2.558
    },
    {
     "el": "O",
     "x": 4.015,
     "y": 1.987,
     "z": 1.096
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     2
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     2
    ],
    [
     5,
     6,
     1
    ],
    [
     5,
     7,
     2
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     2
    ],
    [
     9,
     10,
     2
    ],
    [
     10,
     11,
     2
    ],
    [
     11,
     12,
     2
    ],
    [
     12,
     13,
     2
    ],
    [
     13,
     14,
     2
    ],
    [
     14,
     15,
     2
    ],
    [
     15,
     16,
     1
    ],
    [
     16,
     17,
     1
    ],
    [
     17,
     18,
     1
    ],
    [
     18,
     19,
     1
    ],
    [
     19,
     20,
     1
    ],
    [
     20,
     21,
     1
    ],
    [
     21,
     22,
     1
    ],
    [
     21,
     23,
     2
    ],
    [
     21,
     24,
     2
    ],
    [
     15,
     2,
     2
    ],
    [
     14,
     4,
     2
    ],
    [
     13,
     8,
     2
    ]
   ]
  },
  "AFCGFAGUEYAMAO-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 3.741,
     "y": 1.044,
     "z": -0.792
    },
    {
     "el": "C",
     "x": 2.666,
     "y": -0.007,
     "z": -0.85
    },
    {
     "el": "O",
     "x": 2.289,
     "y": -0.497,
     "z": -1.909
    },
    {
     "el": "N",
     "x": 2.161,
     "y": -0.365,
     "z": 0.381
    },
    {
     "el": "C",
     "x": 1.205,
     "y": -1.446,
     "z": 0.518
    },
    {
     "el": "C",
     "x": -0.201,
     "y": -1.073,
     "z": 0.055
    },
    {
     "el": "C",
     "x": -0.77,
     "y": 0.103,
     "z": 0.837
    },
    {
     "el": "S",
     "x": -2.482,
     "y": 0.386,
     "z": 0.416
    },
    {
     "el": "O",
     "x": -2.588,
     "y": 0.879,
     "z": -0.938
    },
    {
     "el": "O",
     "x": -3.293,
     "y": -0.696,
     "z": 0.921
    },
    {
     "el": "O",
     "x": -2.728,
     "y": 1.671,
     "z": 1.361
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     2
    ],
    [
     1,
     3,
     1
    ],
    [
     3,
     4,
     1
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     1
    ],
    [
     6,
     7,
     1
    ],
    [
     7,
     8,
     2
    ],
    [
     7,
     9,
     2
    ],
    [
     7,
     10,
     1
    ]
   ]
  },
  "SUPKOOSCJHTBAH-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "N",
     "x": -5.097,
     "y": 0.87,
     "z": 2.025
    },
    {
     "el": "C",
     "x": -3.889,
     "y": 1.135,
     "z": 1.394
    },
    {
     "el": "N",
     "x": -3.449,
     "y": 2.414,
     "z": 1.365
    },
    {
     "el": "C",
     "x": -2.277,
     "y": 2.675,
     "z": 0.746
    },
    {
     "el": "N",
     "x": -1.434,
     "y": 1.81,
     "z": 0.145
    },
    {
     "el": "C",
     "x": -1.913,
     "y": 0.557,
     "z": 0.212
    },
    {
     "el": "C",
     "x": -3.093,
     "y": 0.139,
     "z": 0.805
    },
    {
     "el": "N",
     "x": -3.234,
     "y": -1.232,
     "z": 0.7
    },
    {
     "el": "C",
     "x": -2.169,
     "y": -1.63,
     "z": 0.035
    },
    {
     "el": "N",
     "x": -1.343,
     "y": -0.584,
     "z": -0.276
    },
    {
     "el": "C",
     "x": -0.095,
     "y": -0.669,
     "z": -0.997
    },
    {
     "el": "C",
     "x": 1.117,
     "y": -0.462,
     "z": -0.096
    },
    {
     "el": "O",
     "x": 2.299,
     "y": -0.72,
     "z": -0.853
    },
    {
     "el": "C",
     "x": 3.485,
     "y": -0.488,
     "z": -0.085
    },
    {
     "el": "P",
     "x": 4.909,
     "y": -0.975,
     "z": -1.065
    },
    {
     "el": "O",
     "x": 5.024,
     "y": -2.412,
     "z": -1.454
    },
    {
     "el": "O",
     "x": 6.197,
     "y": -0.434,
     "z": -0.27
    },
    {
     "el": "O",
     "x": 4.963,
     "y": 0.007,
     "z": -2.332
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     2
    ],
    [
     2,
     3,
     2
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     2
    ],
    [
     5,
     6,
     2
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     2
    ],
    [
     9,
     10,
     1
    ],
    [
     10,
     11,
     1
    ],
    [
     11,
     12,
     1
    ],
    [
     12,
     13,
     1
    ],
    [
     13,
     14,
     1
    ],
    [
     14,
     15,
     2
    ],
    [
     14,
     16,
     1
    ],
    [
     14,
     17,
     1
    ],
    [
     6,
     1,
     2
    ],
    [
     9,
     5,
     2
    ]
   ]
  },
  "JSWZEAMFRNKZNL-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 3.554,
     "y": 1.867,
     "z": -0.184
    },
    {
     "el": "C",
     "x": 3.737,
     "y": 0.517,
     "z": -0.764
    },
    {
     "el": "N",
     "x": 4.367,
     "y": 0.302,
     "z": -1.963
    },
    {
     "el": "C",
     "x": 4.354,
     "y": -1.04,
     "z": -2.208
    },
    {
     "el": "N",
     "x": 3.751,
     "y": -1.698,
     "z": -1.246
    },
    {
     "el": "C",
     "x": 3.356,
     "y": -0.741,
     "z": -0.33
    },
    {
     "el": "C",
     "x": 2.612,
     "y": -1.138,
     "z": 0.907
    },
    {
     "el": "N",
     "x": 1.175,
     "y": -1.143,
     "z": 0.663
    },
    {
     "el": "C",
     "x": 0.656,
     "y": -2.132,
     "z": -0.299
    },
    {
     "el": "C",
     "x": -0.84,
     "y": -2.446,
     "z": -0.115
    },
    {
     "el": "C",
     "x": -1.559,
     "y": -1.16,
     "z": 0.083
    },
    {
     "el": "C",
     "x": -0.958,
     "y": -0.017,
     "z": 0.577
    },
    {
     "el": "C",
     "x": -1.959,
     "y": 0.995,
     "z": 0.62
    },
    {
     "el": "C",
     "x": -1.965,
     "y": 2.349,
     "z": 1.016
    },
    {
     "el": "C",
     "x": -3.144,
     "y": 3.096,
     "z": 0.922
    },
    {
     "el": "C",
     "x": -4.311,
     "y": 2.514,
     "z": 0.44
    },
    {
     "el": "C",
     "x": -4.336,
     "y": 1.173,
     "z": 0.043
    },
    {
     "el": "C",
     "x": -3.149,
     "y": 0.427,
     "z": 0.144
    },
    {
     "el": "N",
     "x": -2.88,
     "y": -0.897,
     "z": -0.156
    },
    {
     "el": "C",
     "x": -3.859,
     "y": -1.843,
     "z": -0.644
    },
    {
     "el": "C",
     "x": 0.452,
     "y": 0.021,
     "z": 0.963
    },
    {
     "el": "O",
     "x": 0.944,
     "y": 0.993,
     "z": 1.531
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     2
    ],
    [
     2,
     3,
     2
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     2
    ],
    [
     5,
     6,
     1
    ],
    [
     6,
     7,
     1
    ],
    [
     7,
     8,
     1
    ],
    [
     8,
     9,
     1
    ],
    [
     9,
     10,
     1
    ],
    [
     10,
     11,
     2
    ],
    [
     11,
     12,
     2
    ],
    [
     12,
     13,
     2
    ],
    [
     13,
     14,
     2
    ],
    [
     14,
     15,
     2
    ],
    [
     15,
     16,
     2
    ],
    [
     16,
     17,
     2
    ],
    [
     17,
     18,
     2
    ],
    [
     18,
     19,
     1
    ],
    [
     11,
     20,
     1
    ],
    [
     20,
     21,
     2
    ],
    [
     5,
     1,
     2
    ],
    [
     20,
     7,
     1
    ],
    [
     18,
     10,
     2
    ],
    [
     17,
     12,
     2
    ]
   ]
  },
  "HTIQEAQVCYTUBX-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": -1.393,
     "y": 4.893,
     "z": 0.599
    },
    {
     "el": "C",
     "x": -0.453,
     "y": 3.953,
     "z": 1.33
    },
    {
     "el": "O",
     "x": -0.317,
     "y": 2.762,
     "z": 0.546
    },
    {
     "el": "C",
     "x": 0.458,
     "y": 1.806,
     "z": 1.116
    },
    {
     "el": "O",
     "x": 1.052,
     "y": 1.913,
     "z": 2.178
    },
    {
     "el": "C",
     "x": 0.508,
     "y": 0.613,
     "z": 0.24
    },
    {
     "el": "C",
     "x": 1.634,
     "y": -0.134,
     "z": 0.163
    },
    {
     "el": "C",
     "x": 2.91,
     "y": 0.156,
     "z": 0.935
    },
    {
     "el": "O",
     "x": 3.988,
     "y": -0.599,
     "z": 0.355
    },
    {
     "el": "C",
     "x": 5.202,
     "y": -0.405,
     "z": 1.081
    },
    {
     "el": "C",
     "x": 6.316,
     "y": -1.219,
     "z": 0.413
    },
    {
     "el": "N",
     "x": 7.606,
     "y": -1.092,
     "z": 1.089
    },
    {
     "el": "N",
     "x": 1.665,
     "y": -1.235,
     "z": -0.68
    },
    {
     "el": "C",
     "x": 0.63,
     "y": -1.648,
     "z": -1.497
    },
    {
     "el": "C",
     "x": 0.925,
     "y": -2.832,
     "z": -2.381
    },
    {
     "el": "C",
     "x": -0.539,
     "y": -0.967,
     "z": -1.476
    },
    {
     "el": "C",
     "x": -1.678,
     "y": -1.375,
     "z": -2.327
    },
    {
     "el": "O",
     "x": -2.077,
     "y": -2.521,
     "z": -2.457
    },
    {
     "el": "O",
     "x": -2.193,
     "y": -0.278,
     "z": -2.941
    },
    {
     "el": "C",
     "x": -3.31,
     "y": -0.564,
     "z": -3.783
    },
    {
     "el": "C",
     "x": -0.736,
     "y": 0.246,
     "z": -0.568
    },
    {
     "el": "C",
     "x": -1.997,
     "y": 0.127,
     "z": 0.301
    },
    {
     "el": "C",
     "x": -3.055,
     "y": 1.028,
     "z": 0.048
    },
    {
     "el": "C",
     "x": -4.238,
     "y": 0.989,
     "z": 0.787
    },
    {
     "el": "C",
     "x": -4.393,
     "y": 0.047,
     "z": 1.796
    },
    {
     "el": "C",
     "x": -3.365,
     "y": -0.856,
     "z": 2.063
    },
    {
     "el": "C",
     "x": -2.175,
     "y": -0.821,
     "z": 1.325
    },
    {
     "el": "Cl",
     "x": -0.975,
     "y": -1.988,
     "z": 1.747
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     1
    ],
    [
     3,
     4,
     2
    ],
    [
     3,
     5,
     1
    ],
    [
     5,
     6,
     2
    ],
    [
     6,
     7,
     1
    ],
    [
     7,
     8,
     1
    ],
    [
     8,
     9,
     1
    ],
    [
     9,
     10,
     1
    ],
    [
     10,
     11,
     1
    ],
    [
     6,
     12,
     1
    ],
    [
     12,
     13,
     1
    ],
    [
     13,
     14,
     1
    ],
    [
     13,
     15,
     2
    ],
    [
     15,
     16,
     1
    ],
    [
     16,
     17,
     2
    ],
    [
     16,
     18,
     1
    ],
    [
     18,
     19,
     1
    ],
    [
     15,
     20,
     1
    ],
    [
     20,
     21,
     1
    ],
    [
     21,
     22,
     2
    ],
    [
     22,
     23,
     2
    ],
    [
     23,
     24,
     2
    ],
    [
     24,
     25,
     2
    ],
    [
     25,
     26,
     2
    ],
    [
     26,
     27,
     1
    ],
    [
     20,
     5,
     1
    ],
    [
     26,
     21,
     2
    ]
   ]
  },
  "UPALIKSFLSVKIS-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 3.183,
     "y": -0.581,
     "z": -1.423
    },
    {
     "el": "N",
     "x": 4.105,
     "y": -0.438,
     "z": -0.304
    },
    {
     "el": "C",
     "x": 4.58,
     "y": 0.935,
     "z": -0.176
    },
    {
     "el": "C",
     "x": 3.595,
     "y": -1.0,
     "z": 0.959
    },
    {
     "el": "C",
     "x": 2.503,
     "y": -0.246,
     "z": 1.757
    },
    {
     "el": "N",
     "x": 1.194,
     "y": -0.202,
     "z": 1.108
    },
    {
     "el": "C",
     "x": 0.474,
     "y": -1.395,
     "z": 1.049
    },
    {
     "el": "O",
     "x": 0.865,
     "y": -2.454,
     "z": 1.535
    },
    {
     "el": "C",
     "x": -0.839,
     "y": -1.357,
     "z": 0.367
    },
    {
     "el": "C",
     "x": -1.568,
     "y": -2.542,
     "z": 0.203
    },
    {
     "el": "C",
     "x": -2.797,
     "y": -2.517,
     "z": -0.449
    },
    {
     "el": "C",
     "x": -3.301,
     "y": -1.31,
     "z": -0.936
    },
    {
     "el": "C",
     "x": -2.584,
     "y": -0.114,
     "z": -0.771
    },
    {
     "el": "C",
     "x": -3.083,
     "y": 1.109,
     "z": -1.252
    },
    {
     "el": "C",
     "x": -2.391,
     "y": 2.307,
     "z": -1.055
    },
    {
     "el": "N",
     "x": -2.845,
     "y": 3.489,
     "z": -1.648
    },
    {
     "el": "C",
     "x": -1.135,
     "y": 2.261,
     "z": -0.453
    },
    {
     "el": "C",
     "x": -0.619,
     "y": 1.051,
     "z": 0.034
    },
    {
     "el": "C",
     "x": -1.334,
     "y": -0.14,
     "z": -0.113
    },
    {
     "el": "C",
     "x": 0.703,
     "y": 1.038,
     "z": 0.7
    },
    {
     "el": "O",
     "x": 1.293,
     "y": 2.103,
     "z": 0.866
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     1,
     3,
     1
    ],
    [
     3,
     4,
     1
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     1
    ],
    [
     6,
     7,
     2
    ],
    [
     6,
     8,
     1
    ],
    [
     8,
     9,
     2
    ],
    [
     9,
     10,
     2
    ],
    [
     10,
     11,
     2
    ],
    [
     11,
     12,
     2
    ],
    [
     12,
     13,
     2
    ],
    [
     13,
     14,
     2
    ],
    [
     14,
     15,
     1
    ],
    [
     14,
     16,
     2
    ],
    [
     16,
     17,
     2
    ],
    [
     17,
     18,
     2
    ],
    [
     17,
     19,
     1
    ],
    [
     19,
     20,
     2
    ],
    [
     19,
     5,
     1
    ],
    [
     18,
     8,
     2
    ],
    [
     18,
     12,
     2
    ]
   ]
  },
  "REYFJDPCWQRWAA-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": -4.121,
     "y": -2.534,
     "z": -0.592
    },
    {
     "el": "C",
     "x": -3.677,
     "y": -2.731,
     "z": 0.713
    },
    {
     "el": "C",
     "x": -2.449,
     "y": -2.206,
     "z": 1.12
    },
    {
     "el": "C",
     "x": -1.648,
     "y": -1.469,
     "z": 0.23
    },
    {
     "el": "C",
     "x": -0.311,
     "y": -0.944,
     "z": 0.723
    },
    {
     "el": "N",
     "x": 0.323,
     "y": 0.048,
     "z": -0.16
    },
    {
     "el": "C",
     "x": 1.391,
     "y": -0.491,
     "z": -1.029
    },
    {
     "el": "C",
     "x": 2.704,
     "y": -0.598,
     "z": -0.258
    },
    {
     "el": "N",
     "x": 3.458,
     "y": -1.669,
     "z": -0.323
    },
    {
     "el": "C",
     "x": 4.597,
     "y": -1.36,
     "z": 0.592
    },
    {
     "el": "C",
     "x": 4.171,
     "y": -0.14,
     "z": 1.415
    },
    {
     "el": "N",
     "x": 3.144,
     "y": 0.412,
     "z": 0.569
    },
    {
     "el": "C",
     "x": -0.01,
     "y": 1.397,
     "z": -0.12
    },
    {
     "el": "C",
     "x": 0.746,
     "y": 2.38,
     "z": -0.783
    },
    {
     "el": "C",
     "x": 0.416,
     "y": 3.742,
     "z": -0.736
    },
    {
     "el": "C",
     "x": -0.695,
     "y": 4.167,
     "z": -0.022
    },
    {
     "el": "C",
     "x": -1.47,
     "y": 3.228,
     "z": 0.642
    },
    {
     "el": "C",
     "x": -1.128,
     "y": 1.869,
     "z": 0.591
    },
    {
     "el": "C",
     "x": -2.107,
     "y": -1.289,
     "z": -1.083
    },
    {
     "el": "C",
     "x": -3.336,
     "y": -1.814,
     "z": -1.49
    }
   ],
   "bonds": [
    [
     0,
     1,
     2
    ],
    [
     1,
     2,
     2
    ],
    [
     2,
     3,
     2
    ],
    [
     3,
     4,
     1
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     1
    ],
    [
     6,
     7,
     1
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     1
    ],
    [
     9,
     10,
     1
    ],
    [
     10,
     11,
     1
    ],
    [
     5,
     12,
     1
    ],
    [
     12,
     13,
     2
    ],
    [
     13,
     14,
     2
    ],
    [
     14,
     15,
     2
    ],
    [
     15,
     16,
     2
    ],
    [
     16,
     17,
     2
    ],
    [
     3,
     18,
     2
    ],
    [
     18,
     19,
     2
    ],
    [
     19,
     0,
     2
    ],
    [
     11,
     7,
     1
    ],
    [
     17,
     12,
     2
    ]
   ]
  },
  "VMWNQDUVQKEIOC-CYBMUJFWSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": -3.067,
     "y": -2.368,
     "z": 0.272
    },
    {
     "el": "N",
     "x": -2.729,
     "y": -1.508,
     "z": -0.861
    },
    {
     "el": "C",
     "x": -3.726,
     "y": -0.442,
     "z": -1.049
    },
    {
     "el": "C",
     "x": -3.784,
     "y": 0.561,
     "z": 0.109
    },
    {
     "el": "C",
     "x": -2.416,
     "y": 1.001,
     "z": 0.563
    },
    {
     "el": "C",
     "x": -2.299,
     "y": 2.083,
     "z": 1.439
    },
    {
     "el": "C",
     "x": -1.046,
     "y": 2.482,
     "z": 1.886
    },
    {
     "el": "C",
     "x": 0.102,
     "y": 1.819,
     "z": 1.443
    },
    {
     "el": "C",
     "x": 0.035,
     "y": 0.741,
     "z": 0.544
    },
    {
     "el": "C",
     "x": -1.258,
     "y": 0.303,
     "z": 0.15
    },
    {
     "el": "C",
     "x": -1.373,
     "y": -0.899,
     "z": -0.786
    },
    {
     "el": "C",
     "x": -0.264,
     "y": -1.926,
     "z": -0.463
    },
    {
     "el": "C",
     "x": 1.102,
     "y": -1.278,
     "z": -0.478
    },
    {
     "el": "C",
     "x": 2.206,
     "y": -2.013,
     "z": -0.951
    },
    {
     "el": "C",
     "x": 3.474,
     "y": -1.443,
     "z": -0.982
    },
    {
     "el": "C",
     "x": 3.625,
     "y": -0.138,
     "z": -0.543
    },
    {
     "el": "O",
     "x": 4.844,
     "y": 0.49,
     "z": -0.575
    },
    {
     "el": "C",
     "x": 2.535,
     "y": 0.597,
     "z": -0.054
    },
    {
     "el": "O",
     "x": 2.794,
     "y": 1.894,
     "z": 0.315
    },
    {
     "el": "C",
     "x": 1.245,
     "y": 0.043,
     "z": 0.02
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     1
    ],
    [
     3,
     4,
     1
    ],
    [
     4,
     5,
     2
    ],
    [
     5,
     6,
     2
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     2
    ],
    [
     9,
     10,
     1
    ],
    [
     10,
     11,
     1
    ],
    [
     11,
     12,
     1
    ],
    [
     12,
     13,
     2
    ],
    [
     13,
     14,
     2
    ],
    [
     14,
     15,
     2
    ],
    [
     15,
     16,
     1
    ],
    [
     15,
     17,
     2
    ],
    [
     17,
     18,
     1
    ],
    [
     17,
     19,
     2
    ],
    [
     10,
     1,
     1
    ],
    [
     19,
     12,
     2
    ],
    [
     9,
     4,
     2
    ],
    [
     19,
     8,
     1
    ]
   ]
  },
  "NMUSYJAQQFHJEW-KVTDHHQDSA-N": {
   "atoms": [
    {
     "el": "N",
     "x": 4.6,
     "y": -0.087,
     "z": -0.635
    },
    {
     "el": "C",
     "x": 3.247,
     "y": -0.094,
     "z": -0.597
    },
    {
     "el": "N",
     "x": 2.653,
     "y": 0.887,
     "z": 0.123
    },
    {
     "el": "C",
     "x": 1.371,
     "y": 0.954,
     "z": 0.067
    },
    {
     "el": "N",
     "x": 0.608,
     "y": 0.103,
     "z": -0.656
    },
    {
     "el": "C",
     "x": -0.842,
     "y": 0.086,
     "z": -0.575
    },
    {
     "el": "O",
     "x": -1.344,
     "y": 1.406,
     "z": -0.303
    },
    {
     "el": "C",
     "x": -2.417,
     "y": 1.294,
     "z": 0.667
    },
    {
     "el": "C",
     "x": -1.984,
     "y": 1.992,
     "z": 1.96
    },
    {
     "el": "O",
     "x": -0.906,
     "y": 1.298,
     "z": 2.584
    },
    {
     "el": "C",
     "x": -2.704,
     "y": -0.194,
     "z": 0.852
    },
    {
     "el": "O",
     "x": -3.697,
     "y": -0.613,
     "z": -0.1
    },
    {
     "el": "C",
     "x": -1.384,
     "y": -0.858,
     "z": 0.51
    },
    {
     "el": "O",
     "x": -1.619,
     "y": -2.199,
     "z": 0.063
    },
    {
     "el": "C",
     "x": 1.236,
     "y": -0.998,
     "z": -1.18
    },
    {
     "el": "O",
     "x": 0.586,
     "y": -1.981,
     "z": -1.536
    },
    {
     "el": "N",
     "x": 2.596,
     "y": -0.995,
     "z": -1.245
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     2
    ],
    [
     2,
     3,
     2
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     1
    ],
    [
     6,
     7,
     1
    ],
    [
     7,
     8,
     1
    ],
    [
     8,
     9,
     1
    ],
    [
     7,
     10,
     1
    ],
    [
     10,
     11,
     1
    ],
    [
     10,
     12,
     1
    ],
    [
     12,
     13,
     1
    ],
    [
     4,
     14,
     2
    ],
    [
     14,
     15,
     2
    ],
    [
     14,
     16,
     2
    ],
    [
     16,
     1,
     2
    ],
    [
     12,
     5,
     1
    ]
   ]
  },
  "NWIUTZDMDHAVTP-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": -7.071,
     "y": 0.747,
     "z": -0.952
    },
    {
     "el": "C",
     "x": -6.852,
     "y": 0.443,
     "z": 0.529
    },
    {
     "el": "C",
     "x": -8.126,
     "y": -0.168,
     "z": 1.123
    },
    {
     "el": "N",
     "x": -5.737,
     "y": -0.502,
     "z": 0.669
    },
    {
     "el": "C",
     "x": -4.56,
     "y": 0.051,
     "z": 1.356
    },
    {
     "el": "C",
     "x": -3.675,
     "y": 1.035,
     "z": 0.55
    },
    {
     "el": "O",
     "x": -4.347,
     "y": 2.27,
     "z": 0.283
    },
    {
     "el": "C",
     "x": -3.148,
     "y": 0.435,
     "z": -0.762
    },
    {
     "el": "O",
     "x": -2.293,
     "y": -0.688,
     "z": -0.533
    },
    {
     "el": "C",
     "x": -0.972,
     "y": -0.466,
     "z": -0.263
    },
    {
     "el": "C",
     "x": -0.228,
     "y": -1.625,
     "z": -0.032
    },
    {
     "el": "C",
     "x": 1.135,
     "y": -1.555,
     "z": 0.262
    },
    {
     "el": "C",
     "x": 1.778,
     "y": -0.315,
     "z": 0.332
    },
    {
     "el": "C",
     "x": 3.253,
     "y": -0.232,
     "z": 0.622
    },
    {
     "el": "C",
     "x": 4.094,
     "y": -0.301,
     "z": -0.65
    },
    {
     "el": "O",
     "x": 5.472,
     "y": -0.21,
     "z": -0.29
    },
    {
     "el": "C",
     "x": 6.32,
     "y": -0.271,
     "z": -1.435
    },
    {
     "el": "C",
     "x": 7.763,
     "y": -0.172,
     "z": -1.039
    },
    {
     "el": "C",
     "x": 8.281,
     "y": -0.796,
     "z": 0.233
    },
    {
     "el": "C",
     "x": 8.214,
     "y": 0.703,
     "z": 0.104
    },
    {
     "el": "C",
     "x": 1.032,
     "y": 0.846,
     "z": 0.094
    },
    {
     "el": "C",
     "x": -0.334,
     "y": 0.772,
     "z": -0.199
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     1,
     3,
     1
    ],
    [
     3,
     4,
     1
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     1
    ],
    [
     5,
     7,
     1
    ],
    [
     7,
     8,
     1
    ],
    [
     8,
     9,
     1
    ],
    [
     9,
     10,
     2
    ],
    [
     10,
     11,
     2
    ],
    [
     11,
     12,
     2
    ],
    [
     12,
     13,
     1
    ],
    [
     13,
     14,
     1
    ],
    [
     14,
     15,
     1
    ],
    [
     15,
     16,
     1
    ],
    [
     16,
     17,
     1
    ],
    [
     17,
     18,
     1
    ],
    [
     18,
     19,
     1
    ],
    [
     12,
     20,
     2
    ],
    [
     20,
     21,
     2
    ],
    [
     21,
     9,
     2
    ],
    [
     19,
     17,
     1
    ]
   ]
  },
  "GJPICJJJRGTNOD-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": -1.67,
     "y": -2.639,
     "z": 3.672
    },
    {
     "el": "O",
     "x": -1.759,
     "y": -2.604,
     "z": 2.251
    },
    {
     "el": "C",
     "x": -2.983,
     "y": -2.859,
     "z": 1.692
    },
    {
     "el": "C",
     "x": -4.123,
     "y": -3.243,
     "z": 2.405
    },
    {
     "el": "C",
     "x": -5.313,
     "y": -3.543,
     "z": 1.732
    },
    {
     "el": "C",
     "x": -5.372,
     "y": -3.475,
     "z": 0.342
    },
    {
     "el": "C",
     "x": -4.245,
     "y": -3.091,
     "z": -0.379
    },
    {
     "el": "C",
     "x": -3.067,
     "y": -2.753,
     "z": 0.295
    },
    {
     "el": "O",
     "x": -1.974,
     "y": -2.404,
     "z": -0.474
    },
    {
     "el": "C",
     "x": -1.629,
     "y": -1.076,
     "z": -0.441
    },
    {
     "el": "C",
     "x": -0.408,
     "y": -0.683,
     "z": 0.071
    },
    {
     "el": "N",
     "x": 0.491,
     "y": -1.672,
     "z": 0.549
    },
    {
     "el": "S",
     "x": 1.53,
     "y": -1.301,
     "z": 1.805
    },
    {
     "el": "O",
     "x": 0.912,
     "y": -0.357,
     "z": 2.713
    },
    {
     "el": "O",
     "x": 2.002,
     "y": -2.578,
     "z": 2.308
    },
    {
     "el": "C",
     "x": 2.91,
     "y": -0.54,
     "z": 0.992
    },
    {
     "el": "C",
     "x": 3.817,
     "y": -1.335,
     "z": 0.293
    },
    {
     "el": "C",
     "x": 4.923,
     "y": -0.742,
     "z": -0.322
    },
    {
     "el": "C",
     "x": 5.151,
     "y": 0.648,
     "z": -0.249
    },
    {
     "el": "C",
     "x": 6.375,
     "y": 1.266,
     "z": -0.948
    },
    {
     "el": "C",
     "x": 6.31,
     "y": 0.974,
     "z": -2.463
    },
    {
     "el": "C",
     "x": 6.481,
     "y": 2.799,
     "z": -0.783
    },
    {
     "el": "C",
     "x": 7.668,
     "y": 0.654,
     "z": -0.367
    },
    {
     "el": "C",
     "x": 4.225,
     "y": 1.418,
     "z": 0.477
    },
    {
     "el": "C",
     "x": 3.117,
     "y": 0.832,
     "z": 1.099
    },
    {
     "el": "N",
     "x": 0.067,
     "y": 0.566,
     "z": -0.004
    },
    {
     "el": "C",
     "x": -0.75,
     "y": 1.5,
     "z": -0.536
    },
    {
     "el": "C",
     "x": -0.281,
     "y": 2.918,
     "z": -0.587
    },
    {
     "el": "N",
     "x": 0.92,
     "y": 3.223,
     "z": -0.039
    },
    {
     "el": "C",
     "x": 1.31,
     "y": 4.509,
     "z": -0.1
    },
    {
     "el": "C",
     "x": 0.562,
     "y": 5.503,
     "z": -0.679
    },
    {
     "el": "C",
     "x": -0.641,
     "y": 5.106,
     "z": -1.21
    },
    {
     "el": "N",
     "x": -1.084,
     "y": 3.836,
     "z": -1.18
    },
    {
     "el": "N",
     "x": -1.972,
     "y": 1.221,
     "z": -1.043
    },
    {
     "el": "C",
     "x": -2.376,
     "y": -0.061,
     "z": -0.999
    },
    {
     "el": "O",
     "x": -3.574,
     "y": -0.388,
     "z": -1.597
    },
    {
     "el": "C",
     "x": -4.334,
     "y": 0.74,
     "z": -2.039
    },
    {
     "el": "C",
     "x": -5.681,
     "y": 0.237,
     "z": -2.558
    },
    {
     "el": "O",
     "x": -5.533,
     "y": -0.608,
     "z": -3.699
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     2
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     2
    ],
    [
     5,
     6,
     2
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     1
    ],
    [
     8,
     9,
     1
    ],
    [
     9,
     10,
     2
    ],
    [
     10,
     11,
     1
    ],
    [
     11,
     12,
     1
    ],
    [
     12,
     13,
     2
    ],
    [
     12,
     14,
     2
    ],
    [
     12,
     15,
     1
    ],
    [
     15,
     16,
     2
    ],
    [
     16,
     17,
     2
    ],
    [
     17,
     18,
     2
    ],
    [
     18,
     19,
     1
    ],
    [
     19,
     20,
     1
    ],
    [
     19,
     21,
     1
    ],
    [
     19,
     22,
     1
    ],
    [
     18,
     23,
     2
    ],
    [
     23,
     24,
     2
    ],
    [
     10,
     25,
     2
    ],
    [
     25,
     26,
     2
    ],
    [
     26,
     27,
     1
    ],
    [
     27,
     28,
     2
    ],
    [
     28,
     29,
     2
    ],
    [
     29,
     30,
     2
    ],
    [
     30,
     31,
     2
    ],
    [
     31,
     32,
     2
    ],
    [
     26,
     33,
     2
    ],
    [
     33,
     34,
     2
    ],
    [
     34,
     35,
     1
    ],
    [
     35,
     36,
     1
    ],
    [
     36,
     37,
     1
    ],
    [
     37,
     38,
     1
    ],
    [
     7,
     2,
     2
    ],
    [
     34,
     9,
     2
    ],
    [
     24,
     15,
     2
    ],
    [
     32,
     27,
     2
    ]
   ]
  },
  "ZKIAIYBUSXZPLP-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "O",
     "x": 10.162,
     "y": 0.957,
     "z": 1.585
    },
    {
     "el": "C",
     "x": 9.106,
     "y": 0.875,
     "z": 0.967
    },
    {
     "el": "C",
     "x": 9.03,
     "y": 1.273,
     "z": -0.461
    },
    {
     "el": "C",
     "x": 7.882,
     "y": 1.189,
     "z": -1.148
    },
    {
     "el": "C",
     "x": 6.672,
     "y": 0.697,
     "z": -0.491
    },
    {
     "el": "C",
     "x": 5.459,
     "y": 0.591,
     "z": -1.173
    },
    {
     "el": "C",
     "x": 4.318,
     "y": 0.116,
     "z": -0.513
    },
    {
     "el": "C",
     "x": 4.382,
     "y": -0.253,
     "z": 0.832
    },
    {
     "el": "O",
     "x": 3.351,
     "y": -0.736,
     "z": 1.589
    },
    {
     "el": "C",
     "x": 2.028,
     "y": -0.708,
     "z": 1.05
    },
    {
     "el": "C",
     "x": 1.723,
     "y": -2.013,
     "z": 0.316
    },
    {
     "el": "C",
     "x": 0.342,
     "y": -2.032,
     "z": -0.343
    },
    {
     "el": "C",
     "x": -0.811,
     "y": -1.986,
     "z": 0.67
    },
    {
     "el": "N",
     "x": -2.125,
     "y": -2.187,
     "z": 0.042
    },
    {
     "el": "C",
     "x": -3.197,
     "y": -2.328,
     "z": 1.059
    },
    {
     "el": "C",
     "x": -4.051,
     "y": -1.059,
     "z": 1.283
    },
    {
     "el": "N",
     "x": -4.718,
     "y": -0.667,
     "z": 0.032
    },
    {
     "el": "C",
     "x": -5.646,
     "y": 0.376,
     "z": 0.006
    },
    {
     "el": "C",
     "x": -5.611,
     "y": 1.405,
     "z": 0.974
    },
    {
     "el": "C",
     "x": -6.499,
     "y": 2.475,
     "z": 0.966
    },
    {
     "el": "C",
     "x": -7.481,
     "y": 2.564,
     "z": -0.011
    },
    {
     "el": "C",
     "x": -7.569,
     "y": 1.541,
     "z": -0.97
    },
    {
     "el": "S",
     "x": -8.726,
     "y": 1.452,
     "z": -2.247
    },
    {
     "el": "C",
     "x": -8.129,
     "y": -0.045,
     "z": -2.785
    },
    {
     "el": "C",
     "x": -7.063,
     "y": -0.47,
     "z": -2.027
    },
    {
     "el": "C",
     "x": -6.689,
     "y": 0.451,
     "z": -0.978
    },
    {
     "el": "C",
     "x": -3.968,
     "y": -0.949,
     "z": -1.209
    },
    {
     "el": "C",
     "x": -2.455,
     "y": -1.113,
     "z": -0.926
    },
    {
     "el": "C",
     "x": 5.599,
     "y": -0.155,
     "z": 1.514
    },
    {
     "el": "C",
     "x": 6.733,
     "y": 0.319,
     "z": 0.856
    },
    {
     "el": "N",
     "x": 7.951,
     "y": 0.42,
     "z": 1.542
    }
   ],
   "bonds": [
    [
     0,
     1,
     2
    ],
    [
     1,
     2,
     2
    ],
    [
     2,
     3,
     2
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     2
    ],
    [
     5,
     6,
     2
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     1
    ],
    [
     8,
     9,
     1
    ],
    [
     9,
     10,
     1
    ],
    [
     10,
     11,
     1
    ],
    [
     11,
     12,
     1
    ],
    [
     12,
     13,
     1
    ],
    [
     13,
     14,
     1
    ],
    [
     14,
     15,
     1
    ],
    [
     15,
     16,
     1
    ],
    [
     16,
     17,
     1
    ],
    [
     17,
     18,
     2
    ],
    [
     18,
     19,
     2
    ],
    [
     19,
     20,
     2
    ],
    [
     20,
     21,
     2
    ],
    [
     21,
     22,
     2
    ],
    [
     22,
     23,
     2
    ],
    [
     23,
     24,
     2
    ],
    [
     24,
     25,
     2
    ],
    [
     16,
     26,
     1
    ],
    [
     26,
     27,
     1
    ],
    [
     7,
     28,
     2
    ],
    [
     28,
     29,
     2
    ],
    [
     29,
     30,
     2
    ],
    [
     30,
     1,
     2
    ],
    [
     29,
     4,
     2
    ],
    [
     27,
     13,
     1
    ],
    [
     25,
     17,
     2
    ],
    [
     25,
     21,
     2
    ]
   ]
  },
  "RXOVOXFAAGIKDQ-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": -13.728,
     "y": 3.232,
     "z": -0.465
    },
    {
     "el": "C",
     "x": -12.993,
     "y": 2.621,
     "z": 0.477
    },
    {
     "el": "Br",
     "x": -13.748,
     "y": 2.148,
     "z": 2.123
    },
    {
     "el": "C",
     "x": -11.54,
     "y": 2.325,
     "z": 0.185
    },
    {
     "el": "O",
     "x": -11.036,
     "y": 2.652,
     "z": -0.887
    },
    {
     "el": "N",
     "x": -10.888,
     "y": 1.677,
     "z": 1.214
    },
    {
     "el": "C",
     "x": -9.562,
     "y": 1.298,
     "z": 1.205
    },
    {
     "el": "C",
     "x": -8.568,
     "y": 1.469,
     "z": 0.214
    },
    {
     "el": "C",
     "x": -7.374,
     "y": 0.912,
     "z": 0.665
    },
    {
     "el": "C",
     "x": -6.065,
     "y": 0.836,
     "z": 0.015
    },
    {
     "el": "O",
     "x": -5.082,
     "y": 0.375,
     "z": 0.59
    },
    {
     "el": "N",
     "x": -6.042,
     "y": 1.319,
     "z": -1.281
    },
    {
     "el": "C",
     "x": -4.93,
     "y": 1.361,
     "z": -2.1
    },
    {
     "el": "C",
     "x": -3.597,
     "y": 0.954,
     "z": -1.862
    },
    {
     "el": "C",
     "x": -2.834,
     "y": 1.203,
     "z": -3.0
    },
    {
     "el": "C",
     "x": -1.414,
     "y": 0.957,
     "z": -3.252
    },
    {
     "el": "O",
     "x": -0.938,
     "y": 1.023,
     "z": -4.382
    },
    {
     "el": "N",
     "x": -0.684,
     "y": 0.664,
     "z": -2.114
    },
    {
     "el": "C",
     "x": 0.667,
     "y": 0.379,
     "z": -2.062
    },
    {
     "el": "C",
     "x": 1.391,
     "y": 0.103,
     "z": -0.876
    },
    {
     "el": "C",
     "x": 2.709,
     "y": -0.171,
     "z": -1.214
    },
    {
     "el": "C",
     "x": 3.78,
     "y": -0.527,
     "z": -0.3
    },
    {
     "el": "O",
     "x": 3.956,
     "y": 0.074,
     "z": 0.753
    },
    {
     "el": "N",
     "x": 4.514,
     "y": -1.615,
     "z": -0.733
    },
    {
     "el": "C",
     "x": 5.598,
     "y": -2.161,
     "z": -0.076
    },
    {
     "el": "C",
     "x": 6.241,
     "y": -1.766,
     "z": 1.119
    },
    {
     "el": "C",
     "x": 7.307,
     "y": -2.625,
     "z": 1.351
    },
    {
     "el": "C",
     "x": 8.236,
     "y": -2.575,
     "z": 2.459
    },
    {
     "el": "O",
     "x": 7.893,
     "y": -2.419,
     "z": 3.625
    },
    {
     "el": "N",
     "x": 9.556,
     "y": -2.67,
     "z": 2.075
    },
    {
     "el": "C",
     "x": 10.638,
     "y": -2.532,
     "z": 3.031
    },
    {
     "el": "C",
     "x": 10.848,
     "y": -1.087,
     "z": 3.498
    },
    {
     "el": "N",
     "x": 12.102,
     "y": -0.98,
     "z": 4.243
    },
    {
     "el": "C",
     "x": 13.188,
     "y": -0.691,
     "z": 3.639
    },
    {
     "el": "N",
     "x": 13.432,
     "y": -0.437,
     "z": 2.335
    },
    {
     "el": "N",
     "x": 14.341,
     "y": -0.624,
     "z": 4.34
    },
    {
     "el": "N",
     "x": 7.269,
     "y": -3.571,
     "z": 0.348
    },
    {
     "el": "C",
     "x": 8.096,
     "y": -4.757,
     "z": 0.267
    },
    {
     "el": "C",
     "x": 6.261,
     "y": -3.276,
     "z": -0.537
    },
    {
     "el": "N",
     "x": 2.806,
     "y": 0.023,
     "z": -2.577
    },
    {
     "el": "C",
     "x": 4.023,
     "y": 0.025,
     "z": -3.36
    },
    {
     "el": "C",
     "x": 1.568,
     "y": 0.307,
     "z": -3.097
    },
    {
     "el": "N",
     "x": -3.713,
     "y": 1.744,
     "z": -3.925
    },
    {
     "el": "C",
     "x": -3.377,
     "y": 2.168,
     "z": -5.269
    },
    {
     "el": "C",
     "x": -4.971,
     "y": 1.846,
     "z": -3.385
    },
    {
     "el": "N",
     "x": -7.652,
     "y": 0.413,
     "z": 1.928
    },
    {
     "el": "C",
     "x": -6.715,
     "y": -0.267,
     "z": 2.8
    },
    {
     "el": "C",
     "x": -8.967,
     "y": 0.642,
     "z": 2.254
    }
   ],
   "bonds": [
    [
     0,
     1,
     2
    ],
    [
     1,
     2,
     1
    ],
    [
     1,
     3,
     1
    ],
    [
     3,
     4,
     2
    ],
    [
     3,
     5,
     1
    ],
    [
     5,
     6,
     1
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     1
    ],
    [
     9,
     10,
     2
    ],
    [
     9,
     11,
     1
    ],
    [
     11,
     12,
     1
    ],
    [
     12,
     13,
     2
    ],
    [
     13,
     14,
     2
    ],
    [
     14,
     15,
     1
    ],
    [
     15,
     16,
     2
    ],
    [
     15,
     17,
     1
    ],
    [
     17,
     18,
     1
    ],
    [
     18,
     19,
     2
    ],
    [
     19,
     20,
     2
    ],
    [
     20,
     21,
     1
    ],
    [
     21,
     22,
     2
    ],
    [
     21,
     23,
     1
    ],
    [
     23,
     24,
     1
    ],
    [
     24,
     25,
     2
    ],
    [
     25,
     26,
     2
    ],
    [
     26,
     27,
     1
    ],
    [
     27,
     28,
     2
    ],
    [
     27,
     29,
     1
    ],
    [
     29,
     30,
     1
    ],
    [
     30,
     31,
     1
    ],
    [
     31,
     32,
     1
    ],
    [
     32,
     33,
     2
    ],
    [
     33,
     34,
     1
    ],
    [
     33,
     35,
     1
    ],
    [
     26,
     36,
     2
    ],
    [
     36,
     37,
     1
    ],
    [
     36,
     38,
     2
    ],
    [
     20,
     39,
     2
    ],
    [
     39,
     40,
     1
    ],
    [
     39,
     41,
     2
    ],
    [
     14,
     42,
     2
    ],
    [
     42,
     43,
     1
    ],
    [
     42,
     44,
     2
    ],
    [
     8,
     45,
     2
    ],
    [
     45,
     46,
     1
    ],
    [
     45,
     47,
     2
    ],
    [
     47,
     6,
     2
    ],
    [
     44,
     12,
     2
    ],
    [
     41,
     18,
     2
    ],
    [
     38,
     24,
     2
    ]
   ]
  },
  "QHMBSVQNZZTUGM-ZWKOTPCHSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": -3.438,
     "y": 2.639,
     "z": 1.445
    },
    {
     "el": "C",
     "x": -3.573,
     "y": 1.356,
     "z": 1.063
    },
    {
     "el": "C",
     "x": -4.561,
     "y": 0.461,
     "z": 1.759
    },
    {
     "el": "C",
     "x": -2.712,
     "y": 0.78,
     "z": -0.071
    },
    {
     "el": "C",
     "x": -3.536,
     "y": 0.292,
     "z": -1.277
    },
    {
     "el": "C",
     "x": -4.085,
     "y": -1.13,
     "z": -1.165
    },
    {
     "el": "C",
     "x": -3.133,
     "y": -2.114,
     "z": -0.545
    },
    {
     "el": "C",
     "x": -3.457,
     "y": -3.565,
     "z": -0.753
    },
    {
     "el": "C",
     "x": -2.054,
     "y": -1.722,
     "z": 0.153
    },
    {
     "el": "C",
     "x": -1.691,
     "y": -0.282,
     "z": 0.445
    },
    {
     "el": "C",
     "x": -0.262,
     "y": 0.095,
     "z": 0.048
    },
    {
     "el": "C",
     "x": 0.282,
     "y": -0.222,
     "z": -1.208
    },
    {
     "el": "O",
     "x": -0.497,
     "y": -0.837,
     "z": -2.148
    },
    {
     "el": "C",
     "x": 1.606,
     "y": 0.092,
     "z": -1.54
    },
    {
     "el": "C",
     "x": 2.431,
     "y": 0.75,
     "z": -0.623
    },
    {
     "el": "C",
     "x": 3.863,
     "y": 1.078,
     "z": -0.966
    },
    {
     "el": "C",
     "x": 4.773,
     "y": -0.151,
     "z": -1.071
    },
    {
     "el": "C",
     "x": 4.955,
     "y": -0.945,
     "z": 0.229
    },
    {
     "el": "C",
     "x": 5.548,
     "y": -0.167,
     "z": 1.406
    },
    {
     "el": "C",
     "x": 6.931,
     "y": 0.4,
     "z": 1.125
    },
    {
     "el": "C",
     "x": 1.894,
     "y": 1.112,
     "z": 0.615
    },
    {
     "el": "C",
     "x": 0.568,
     "y": 0.808,
     "z": 0.931
    },
    {
     "el": "O",
     "x": 0.146,
     "y": 1.272,
     "z": 2.149
    }
   ],
   "bonds": [
    [
     0,
     1,
     2
    ],
    [
     1,
     2,
     1
    ],
    [
     1,
     3,
     1
    ],
    [
     3,
     4,
     1
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     1
    ],
    [
     6,
     7,
     1
    ],
    [
     6,
     8,
     2
    ],
    [
     8,
     9,
     1
    ],
    [
     9,
     10,
     1
    ],
    [
     10,
     11,
     2
    ],
    [
     11,
     12,
     1
    ],
    [
     11,
     13,
     2
    ],
    [
     13,
     14,
     2
    ],
    [
     14,
     15,
     1
    ],
    [
     15,
     16,
     1
    ],
    [
     16,
     17,
     1
    ],
    [
     17,
     18,
     1
    ],
    [
     18,
     19,
     1
    ],
    [
     14,
     20,
     2
    ],
    [
     20,
     21,
     2
    ],
    [
     21,
     22,
     1
    ],
    [
     9,
     3,
     1
    ],
    [
     21,
     10,
     2
    ]
   ]
  },
  "OGHNVEJMJSYVRP-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 8.195,
     "y": -2.723,
     "z": -2.119
    },
    {
     "el": "O",
     "x": 7.152,
     "y": -2.218,
     "z": -1.299
    },
    {
     "el": "C",
     "x": 7.35,
     "y": -2.23,
     "z": 0.06
    },
    {
     "el": "C",
     "x": 8.527,
     "y": -2.659,
     "z": 0.684
    },
    {
     "el": "C",
     "x": 8.639,
     "y": -2.632,
     "z": 2.076
    },
    {
     "el": "C",
     "x": 7.577,
     "y": -2.178,
     "z": 2.852
    },
    {
     "el": "C",
     "x": 6.398,
     "y": -1.746,
     "z": 2.241
    },
    {
     "el": "C",
     "x": 6.275,
     "y": -1.767,
     "z": 0.847
    },
    {
     "el": "O",
     "x": 5.156,
     "y": -1.366,
     "z": 0.16
    },
    {
     "el": "C",
     "x": 4.074,
     "y": -0.82,
     "z": 0.911
    },
    {
     "el": "C",
     "x": 2.97,
     "y": -0.416,
     "z": -0.076
    },
    {
     "el": "N",
     "x": 1.837,
     "y": 0.225,
     "z": 0.607
    },
    {
     "el": "C",
     "x": 0.777,
     "y": 0.565,
     "z": -0.363
    },
    {
     "el": "C",
     "x": -0.415,
     "y": 1.198,
     "z": 0.38
    },
    {
     "el": "O",
     "x": -0.826,
     "y": 0.295,
     "z": 1.42
    },
    {
     "el": "C",
     "x": -1.582,
     "y": 1.468,
     "z": -0.577
    },
    {
     "el": "O",
     "x": -2.522,
     "y": 2.339,
     "z": 0.076
    },
    {
     "el": "C",
     "x": -3.602,
     "y": 2.56,
     "z": -0.754
    },
    {
     "el": "C",
     "x": -3.575,
     "y": 3.691,
     "z": -1.579
    },
    {
     "el": "C",
     "x": -4.643,
     "y": 3.969,
     "z": -2.427
    },
    {
     "el": "C",
     "x": -5.768,
     "y": 3.138,
     "z": -2.463
    },
    {
     "el": "C",
     "x": -5.789,
     "y": 2.03,
     "z": -1.606
    },
    {
     "el": "N",
     "x": -6.76,
     "y": 1.072,
     "z": -1.424
    },
    {
     "el": "C",
     "x": -6.385,
     "y": 0.164,
     "z": -0.463
    },
    {
     "el": "C",
     "x": -7.065,
     "y": -0.955,
     "z": 0.034
    },
    {
     "el": "C",
     "x": -6.436,
     "y": -1.704,
     "z": 1.032
    },
    {
     "el": "C",
     "x": -5.18,
     "y": -1.345,
     "z": 1.514
    },
    {
     "el": "C",
     "x": -4.516,
     "y": -0.223,
     "z": 1.005
    },
    {
     "el": "C",
     "x": -5.124,
     "y": 0.548,
     "z": -0.008
    },
    {
     "el": "C",
     "x": -4.739,
     "y": 1.72,
     "z": -0.739
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     2
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     2
    ],
    [
     5,
     6,
     2
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     1
    ],
    [
     8,
     9,
     1
    ],
    [
     9,
     10,
     1
    ],
    [
     10,
     11,
     1
    ],
    [
     11,
     12,
     1
    ],
    [
     12,
     13,
     1
    ],
    [
     13,
     14,
     1
    ],
    [
     13,
     15,
     1
    ],
    [
     15,
     16,
     1
    ],
    [
     16,
     17,
     1
    ],
    [
     17,
     18,
     2
    ],
    [
     18,
     19,
     2
    ],
    [
     19,
     20,
     2
    ],
    [
     20,
     21,
     2
    ],
    [
     21,
     22,
     2
    ],
    [
     22,
     23,
     2
    ],
    [
     23,
     24,
     2
    ],
    [
     24,
     25,
     2
    ],
    [
     25,
     26,
     2
    ],
    [
     26,
     27,
     2
    ],
    [
     27,
     28,
     2
    ],
    [
     28,
     29,
     2
    ],
    [
     7,
     2,
     2
    ],
    [
     29,
     17,
     2
    ],
    [
     29,
     21,
     2
    ],
    [
     28,
     23,
     2
    ]
   ]
  },
  "LNZMRLHZGOBKAN-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "O",
     "x": 4.521,
     "y": 2.353,
     "z": -1.433
    },
    {
     "el": "C",
     "x": 3.603,
     "y": 2.972,
     "z": -0.927
    },
    {
     "el": "O",
     "x": 3.446,
     "y": 4.295,
     "z": -1.081
    },
    {
     "el": "C",
     "x": 2.574,
     "y": 2.397,
     "z": -0.009
    },
    {
     "el": "C",
     "x": 2.908,
     "y": 1.476,
     "z": 0.929
    },
    {
     "el": "C",
     "x": 4.326,
     "y": 1.013,
     "z": 1.215
    },
    {
     "el": "N",
     "x": 4.529,
     "y": -0.41,
     "z": 0.86
    },
    {
     "el": "C",
     "x": 4.597,
     "y": -1.339,
     "z": 1.841
    },
    {
     "el": "C",
     "x": 4.958,
     "y": -2.645,
     "z": 1.564
    },
    {
     "el": "C",
     "x": 5.354,
     "y": -2.979,
     "z": 0.269
    },
    {
     "el": "C",
     "x": 6.213,
     "y": -4.204,
     "z": 0.066
    },
    {
     "el": "C",
     "x": 7.706,
     "y": -3.864,
     "z": -0.032
    },
    {
     "el": "S",
     "x": 8.336,
     "y": -2.879,
     "z": 1.324
    },
    {
     "el": "O",
     "x": 7.801,
     "y": -1.537,
     "z": 1.074
    },
    {
     "el": "O",
     "x": 9.781,
     "y": -2.99,
     "z": 1.169
    },
    {
     "el": "O",
     "x": 7.783,
     "y": -3.529,
     "z": 2.51
    },
    {
     "el": "C",
     "x": 5.204,
     "y": -2.039,
     "z": -0.748
    },
    {
     "el": "C",
     "x": 4.801,
     "y": -0.752,
     "z": -0.421
    },
    {
     "el": "C",
     "x": 1.863,
     "y": 0.847,
     "z": 1.825
    },
    {
     "el": "S",
     "x": 0.287,
     "y": 0.638,
     "z": 0.958
    },
    {
     "el": "C",
     "x": 0.132,
     "y": 2.416,
     "z": 0.602
    },
    {
     "el": "C",
     "x": -0.746,
     "y": 2.845,
     "z": -0.615
    },
    {
     "el": "N",
     "x": -1.659,
     "y": 1.843,
     "z": -1.221
    },
    {
     "el": "C",
     "x": -2.823,
     "y": 1.465,
     "z": -0.577
    },
    {
     "el": "O",
     "x": -3.118,
     "y": 1.925,
     "z": 0.527
    },
    {
     "el": "C",
     "x": -3.695,
     "y": 0.441,
     "z": -1.355
    },
    {
     "el": "N",
     "x": -4.974,
     "y": 0.266,
     "z": -0.69
    },
    {
     "el": "C",
     "x": -5.997,
     "y": 1.151,
     "z": -0.9
    },
    {
     "el": "O",
     "x": -5.943,
     "y": 1.989,
     "z": -1.798
    },
    {
     "el": "C",
     "x": -7.153,
     "y": 1.059,
     "z": -0.042
    },
    {
     "el": "N",
     "x": -8.253,
     "y": 1.862,
     "z": -0.281
    },
    {
     "el": "C",
     "x": -9.211,
     "y": 1.585,
     "z": 0.641
    },
    {
     "el": "N",
     "x": -8.807,
     "y": 0.662,
     "z": 1.476
    },
    {
     "el": "C",
     "x": -7.516,
     "y": 0.318,
     "z": 1.081
    },
    {
     "el": "C",
     "x": -6.731,
     "y": -0.676,
     "z": 1.807
    },
    {
     "el": "O",
     "x": -5.575,
     "y": -0.995,
     "z": 1.555
    },
    {
     "el": "O",
     "x": -7.378,
     "y": -1.268,
     "z": 2.838
    },
    {
     "el": "C",
     "x": -2.991,
     "y": -0.895,
     "z": -1.51
    },
    {
     "el": "C",
     "x": -2.802,
     "y": -1.445,
     "z": -2.788
    },
    {
     "el": "C",
     "x": -2.149,
     "y": -2.669,
     "z": -2.944
    },
    {
     "el": "C",
     "x": -1.684,
     "y": -3.361,
     "z": -1.828
    },
    {
     "el": "C",
     "x": -1.875,
     "y": -2.834,
     "z": -0.553
    },
    {
     "el": "C",
     "x": -2.528,
     "y": -1.61,
     "z": -0.393
    },
    {
     "el": "C",
     "x": 0.614,
     "y": 3.051,
     "z": -1.337
    },
    {
     "el": "O",
     "x": 0.985,
     "y": 3.205,
     "z": -2.477
    },
    {
     "el": "N",
     "x": 1.288,
     "y": 2.844,
     "z": -0.173
    }
   ],
   "bonds": [
    [
     0,
     1,
     2
    ],
    [
     1,
     2,
     1
    ],
    [
     1,
     3,
     1
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     1
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     2
    ],
    [
     9,
     10,
     1
    ],
    [
     10,
     11,
     1
    ],
    [
     11,
     12,
     1
    ],
    [
     12,
     13,
     2
    ],
    [
     12,
     14,
     2
    ],
    [
     12,
     15,
     1
    ],
    [
     9,
     16,
     2
    ],
    [
     16,
     17,
     2
    ],
    [
     4,
     18,
     1
    ],
    [
     18,
     19,
     1
    ],
    [
     19,
     20,
     1
    ],
    [
     20,
     21,
     1
    ],
    [
     21,
     22,
     1
    ],
    [
     22,
     23,
     1
    ],
    [
     23,
     24,
     2
    ],
    [
     23,
     25,
     1
    ],
    [
     25,
     26,
     1
    ],
    [
     26,
     27,
     1
    ],
    [
     27,
     28,
     2
    ],
    [
     27,
     29,
     1
    ],
    [
     29,
     30,
     2
    ],
    [
     30,
     31,
     2
    ],
    [
     31,
     32,
     2
    ],
    [
     32,
     33,
     2
    ],
    [
     33,
     34,
     1
    ],
    [
     34,
     35,
     2
    ],
    [
     34,
     36,
     1
    ],
    [
     25,
     37,
     1
    ],
    [
     37,
     38,
     2
    ],
    [
     38,
     39,
     2
    ],
    [
     39,
     40,
     2
    ],
    [
     40,
     41,
     2
    ],
    [
     41,
     42,
     2
    ],
    [
     21,
     43,
     1
    ],
    [
     43,
     44,
     2
    ],
    [
     43,
     45,
     1
    ],
    [
     45,
     3,
     1
    ],
    [
     17,
     6,
     2
    ],
    [
     45,
     20,
     1
    ],
    [
     33,
     29,
     2
    ],
    [
     42,
     37,
     2
    ]
   ]
  },
  "XDDJGVMJFWAHJX-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "O",
     "x": 2.86,
     "y": -3.029,
     "z": 0.89
    },
    {
     "el": "C",
     "x": 3.036,
     "y": -1.821,
     "z": 0.916
    },
    {
     "el": "O",
     "x": 4.186,
     "y": -1.336,
     "z": 1.446
    },
    {
     "el": "C",
     "x": 2.102,
     "y": -0.713,
     "z": 0.453
    },
    {
     "el": "N",
     "x": 0.745,
     "y": -1.26,
     "z": 0.302
    },
    {
     "el": "C",
     "x": -0.252,
     "y": -0.463,
     "z": 0.125
    },
    {
     "el": "C",
     "x": -1.599,
     "y": -1.1,
     "z": -0.042
    },
    {
     "el": "C",
     "x": -1.904,
     "y": -2.245,
     "z": 0.704
    },
    {
     "el": "C",
     "x": -3.149,
     "y": -2.859,
     "z": 0.566
    },
    {
     "el": "C",
     "x": -4.088,
     "y": -2.34,
     "z": -0.325
    },
    {
     "el": "C",
     "x": -3.781,
     "y": -1.212,
     "z": -1.086
    },
    {
     "el": "C",
     "x": -2.536,
     "y": -0.595,
     "z": -0.952
    },
    {
     "el": "C",
     "x": -0.152,
     "y": 1.027,
     "z": 0.063
    },
    {
     "el": "C",
     "x": -1.144,
     "y": 1.785,
     "z": 0.708
    },
    {
     "el": "C",
     "x": -1.192,
     "y": 3.166,
     "z": 0.531
    },
    {
     "el": "Cl",
     "x": -2.421,
     "y": 4.085,
     "z": 1.307
    },
    {
     "el": "C",
     "x": -0.267,
     "y": 3.803,
     "z": -0.289
    },
    {
     "el": "C",
     "x": 0.739,
     "y": 3.057,
     "z": -0.909
    },
    {
     "el": "C",
     "x": 0.832,
     "y": 1.674,
     "z": -0.703
    },
    {
     "el": "N",
     "x": 1.922,
     "y": 1.027,
     "z": -1.303
    },
    {
     "el": "C",
     "x": 2.556,
     "y": -0.114,
     "z": -0.87
    },
    {
     "el": "O",
     "x": 3.507,
     "y": -0.536,
     "z": -1.531
    }
   ],
   "bonds": [
    [
     0,
     1,
     2
    ],
    [
     1,
     2,
     1
    ],
    [
     1,
     3,
     1
    ],
    [
     3,
     4,
     1
    ],
    [
     4,
     5,
     2
    ],
    [
     5,
     6,
     1
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     2
    ],
    [
     9,
     10,
     2
    ],
    [
     10,
     11,
     2
    ],
    [
     5,
     12,
     1
    ],
    [
     12,
     13,
     2
    ],
    [
     13,
     14,
     2
    ],
    [
     14,
     15,
     1
    ],
    [
     14,
     16,
     2
    ],
    [
     16,
     17,
     2
    ],
    [
     17,
     18,
     2
    ],
    [
     18,
     19,
     1
    ],
    [
     19,
     20,
     1
    ],
    [
     20,
     21,
     2
    ],
    [
     20,
     3,
     1
    ],
    [
     11,
     6,
     2
    ],
    [
     18,
     12,
     2
    ]
   ]
  },
  "VHFVKMTVMIZMIK-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "Cl",
     "x": 3.612,
     "y": -1.561,
     "z": -1.533
    },
    {
     "el": "C",
     "x": 2.633,
     "y": -0.63,
     "z": -0.463
    },
    {
     "el": "C",
     "x": 3.229,
     "y": 0.066,
     "z": 0.581
    },
    {
     "el": "C",
     "x": 2.43,
     "y": 0.812,
     "z": 1.438
    },
    {
     "el": "C",
     "x": 1.044,
     "y": 0.854,
     "z": 1.242
    },
    {
     "el": "C",
     "x": 0.412,
     "y": 0.156,
     "z": 0.197
    },
    {
     "el": "N",
     "x": -0.961,
     "y": 0.215,
     "z": 0.015
    },
    {
     "el": "C",
     "x": -1.602,
     "y": -0.231,
     "z": -1.234
    },
    {
     "el": "C",
     "x": -2.994,
     "y": 0.421,
     "z": -1.393
    },
    {
     "el": "N",
     "x": -3.946,
     "y": 0.162,
     "z": -0.295
    },
    {
     "el": "C",
     "x": -3.242,
     "y": -0.176,
     "z": 0.953
    },
    {
     "el": "C",
     "x": -1.863,
     "y": 0.495,
     "z": 1.147
    },
    {
     "el": "C",
     "x": 1.248,
     "y": -0.584,
     "z": -0.654
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     2
    ],
    [
     2,
     3,
     2
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     2
    ],
    [
     5,
     6,
     1
    ],
    [
     6,
     7,
     1
    ],
    [
     7,
     8,
     1
    ],
    [
     8,
     9,
     1
    ],
    [
     9,
     10,
     1
    ],
    [
     10,
     11,
     1
    ],
    [
     5,
     12,
     2
    ],
    [
     12,
     1,
     2
    ],
    [
     11,
     6,
     1
    ]
   ]
  },
  "KPBZROQVTHLCDU-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 6.277,
     "y": -2.717,
     "z": 0.591
    },
    {
     "el": "C",
     "x": 6.367,
     "y": -1.358,
     "z": -0.089
    },
    {
     "el": "C",
     "x": 5.118,
     "y": -1.022,
     "z": -0.896
    },
    {
     "el": "C",
     "x": 3.915,
     "y": -0.788,
     "z": -0.018
    },
    {
     "el": "O",
     "x": 2.992,
     "y": -1.582,
     "z": 0.1
    },
    {
     "el": "O",
     "x": 4.015,
     "y": 0.411,
     "z": 0.614
    },
    {
     "el": "C",
     "x": 2.897,
     "y": 0.723,
     "z": 1.452
    },
    {
     "el": "O",
     "x": 1.819,
     "y": 1.228,
     "z": 0.67
    },
    {
     "el": "C",
     "x": 0.697,
     "y": 1.429,
     "z": 1.397
    },
    {
     "el": "O",
     "x": 0.575,
     "y": 1.297,
     "z": 2.603
    },
    {
     "el": "C",
     "x": -0.411,
     "y": 1.793,
     "z": 0.497
    },
    {
     "el": "C",
     "x": -0.465,
     "y": 2.983,
     "z": -0.139
    },
    {
     "el": "C",
     "x": 0.581,
     "y": 4.062,
     "z": -0.029
    },
    {
     "el": "N",
     "x": -1.564,
     "y": 3.279,
     "z": -0.93
    },
    {
     "el": "C",
     "x": -2.693,
     "y": 2.478,
     "z": -1.037
    },
    {
     "el": "C",
     "x": -3.839,
     "y": 3.062,
     "z": -1.824
    },
    {
     "el": "C",
     "x": -2.718,
     "y": 1.271,
     "z": -0.424
    },
    {
     "el": "C",
     "x": -3.887,
     "y": 0.371,
     "z": -0.538
    },
    {
     "el": "O",
     "x": -4.496,
     "y": 0.154,
     "z": -1.574
    },
    {
     "el": "O",
     "x": -4.161,
     "y": -0.166,
     "z": 0.676
    },
    {
     "el": "C",
     "x": -5.249,
     "y": -1.089,
     "z": 0.673
    },
    {
     "el": "C",
     "x": -1.519,
     "y": 0.755,
     "z": 0.375
    },
    {
     "el": "C",
     "x": -0.973,
     "y": -0.551,
     "z": -0.228
    },
    {
     "el": "C",
     "x": -0.536,
     "y": -0.544,
     "z": -1.572
    },
    {
     "el": "C",
     "x": -0.023,
     "y": -1.692,
     "z": -2.174
    },
    {
     "el": "C",
     "x": 0.071,
     "y": -2.872,
     "z": -1.445
    },
    {
     "el": "C",
     "x": -0.346,
     "y": -2.908,
     "z": -0.112
    },
    {
     "el": "Cl",
     "x": -0.198,
     "y": -4.423,
     "z": 0.715
    },
    {
     "el": "C",
     "x": -0.867,
     "y": -1.755,
     "z": 0.504
    },
    {
     "el": "Cl",
     "x": -1.378,
     "y": -1.827,
     "z": 2.162
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     1
    ],
    [
     3,
     4,
     2
    ],
    [
     3,
     5,
     1
    ],
    [
     5,
     6,
     1
    ],
    [
     6,
     7,
     1
    ],
    [
     7,
     8,
     1
    ],
    [
     8,
     9,
     2
    ],
    [
     8,
     10,
     1
    ],
    [
     10,
     11,
     2
    ],
    [
     11,
     12,
     1
    ],
    [
     11,
     13,
     1
    ],
    [
     13,
     14,
     1
    ],
    [
     14,
     15,
     1
    ],
    [
     14,
     16,
     2
    ],
    [
     16,
     17,
     1
    ],
    [
     17,
     18,
     2
    ],
    [
     17,
     19,
     1
    ],
    [
     19,
     20,
     1
    ],
    [
     16,
     21,
     1
    ],
    [
     21,
     22,
     1
    ],
    [
     22,
     23,
     2
    ],
    [
     23,
     24,
     2
    ],
    [
     24,
     25,
     2
    ],
    [
     25,
     26,
     2
    ],
    [
     26,
     27,
     1
    ],
    [
     26,
     28,
     2
    ],
    [
     28,
     29,
     1
    ],
    [
     21,
     10,
     1
    ],
    [
     28,
     22,
     2
    ]
   ]
  },
  "GDLIGKIOYRNHDA-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 4.367,
     "y": 1.122,
     "z": 1.415
    },
    {
     "el": "N",
     "x": 4.245,
     "y": -0.336,
     "z": 1.34
    },
    {
     "el": "C",
     "x": 5.576,
     "y": -0.934,
     "z": 1.206
    },
    {
     "el": "C",
     "x": 3.385,
     "y": -0.766,
     "z": 0.224
    },
    {
     "el": "C",
     "x": 1.913,
     "y": -0.379,
     "z": 0.41
    },
    {
     "el": "C",
     "x": 1.052,
     "y": -0.978,
     "z": -0.711
    },
    {
     "el": "N",
     "x": -0.372,
     "y": -0.557,
     "z": -0.605
    },
    {
     "el": "C",
     "x": -1.138,
     "y": -1.487,
     "z": 0.143
    },
    {
     "el": "C",
     "x": -1.353,
     "y": -2.773,
     "z": -0.392
    },
    {
     "el": "C",
     "x": -2.068,
     "y": -3.747,
     "z": 0.307
    },
    {
     "el": "C",
     "x": -2.586,
     "y": -3.452,
     "z": 1.561
    },
    {
     "el": "C",
     "x": -2.395,
     "y": -2.183,
     "z": 2.105
    },
    {
     "el": "C",
     "x": -1.681,
     "y": -1.196,
     "z": 1.4
    },
    {
     "el": "C",
     "x": -1.511,
     "y": 0.167,
     "z": 2.004
    },
    {
     "el": "C",
     "x": -2.223,
     "y": 1.206,
     "z": 1.152
    },
    {
     "el": "C",
     "x": -1.512,
     "y": 1.627,
     "z": -0.116
    },
    {
     "el": "C",
     "x": -1.772,
     "y": 2.957,
     "z": -0.533
    },
    {
     "el": "C",
     "x": -1.189,
     "y": 3.494,
     "z": -1.676
    },
    {
     "el": "C",
     "x": -0.351,
     "y": 2.699,
     "z": -2.433
    },
    {
     "el": "Cl",
     "x": 0.365,
     "y": 3.33,
     "z": -3.865
    },
    {
     "el": "C",
     "x": -0.097,
     "y": 1.381,
     "z": -2.052
    },
    {
     "el": "C",
     "x": -0.654,
     "y": 0.807,
     "z": -0.883
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     1,
     3,
     1
    ],
    [
     3,
     4,
     1
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     1
    ],
    [
     6,
     7,
     1
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     2
    ],
    [
     9,
     10,
     2
    ],
    [
     10,
     11,
     2
    ],
    [
     11,
     12,
     2
    ],
    [
     12,
     13,
     1
    ],
    [
     13,
     14,
     1
    ],
    [
     14,
     15,
     1
    ],
    [
     15,
     16,
     2
    ],
    [
     16,
     17,
     2
    ],
    [
     17,
     18,
     2
    ],
    [
     18,
     19,
     1
    ],
    [
     18,
     20,
     2
    ],
    [
     20,
     21,
     2
    ],
    [
     21,
     6,
     1
    ],
    [
     12,
     7,
     2
    ],
    [
     21,
     15,
     2
    ]
   ]
  },
  "DGBIGWXXNGSACT-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "O",
     "x": -1.142,
     "y": -4.538,
     "z": -0.487
    },
    {
     "el": "C",
     "x": -1.019,
     "y": -3.378,
     "z": -0.09
    },
    {
     "el": "C",
     "x": -0.269,
     "y": -3.023,
     "z": 1.18
    },
    {
     "el": "N",
     "x": 0.877,
     "y": -2.173,
     "z": 0.886
    },
    {
     "el": "C",
     "x": 0.69,
     "y": -0.972,
     "z": 0.457
    },
    {
     "el": "C",
     "x": 1.923,
     "y": -0.168,
     "z": 0.199
    },
    {
     "el": "C",
     "x": 2.844,
     "y": -0.061,
     "z": 1.252
    },
    {
     "el": "C",
     "x": 4.01,
     "y": 0.689,
     "z": 1.093
    },
    {
     "el": "C",
     "x": 4.267,
     "y": 1.326,
     "z": -0.119
    },
    {
     "el": "C",
     "x": 3.365,
     "y": 1.205,
     "z": -1.178
    },
    {
     "el": "C",
     "x": 2.194,
     "y": 0.454,
     "z": -1.028
    },
    {
     "el": "Cl",
     "x": 1.163,
     "y": 0.308,
     "z": -2.406
    },
    {
     "el": "C",
     "x": -0.641,
     "y": -0.333,
     "z": 0.223
    },
    {
     "el": "C",
     "x": -0.788,
     "y": 1.025,
     "z": 0.558
    },
    {
     "el": "C",
     "x": -1.947,
     "y": 1.716,
     "z": 0.183
    },
    {
     "el": "N",
     "x": -2.089,
     "y": 3.138,
     "z": 0.52
    },
    {
     "el": "O",
     "x": -1.152,
     "y": 3.682,
     "z": 1.12
    },
    {
     "el": "O",
     "x": -3.138,
     "y": 3.707,
     "z": 0.187
    },
    {
     "el": "C",
     "x": -2.96,
     "y": 1.067,
     "z": -0.529
    },
    {
     "el": "C",
     "x": -2.821,
     "y": -0.288,
     "z": -0.838
    },
    {
     "el": "C",
     "x": -1.686,
     "y": -1.008,
     "z": -0.434
    },
    {
     "el": "N",
     "x": -1.68,
     "y": -2.374,
     "z": -0.748
    }
   ],
   "bonds": [
    [
     0,
     1,
     2
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     1
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     2
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     2
    ],
    [
     9,
     10,
     2
    ],
    [
     10,
     11,
     1
    ],
    [
     4,
     12,
     1
    ],
    [
     12,
     13,
     2
    ],
    [
     13,
     14,
     2
    ],
    [
     14,
     15,
     1
    ],
    [
     15,
     16,
     2
    ],
    [
     15,
     17,
     1
    ],
    [
     14,
     18,
     2
    ],
    [
     18,
     19,
     2
    ],
    [
     19,
     20,
     2
    ],
    [
     20,
     21,
     1
    ],
    [
     21,
     1,
     1
    ],
    [
     10,
     5,
     2
    ],
    [
     20,
     12,
     2
    ]
   ]
  },
  "GJSURZIOUXUGAL-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "Cl",
     "x": 1.707,
     "y": -2.009,
     "z": 1.631
    },
    {
     "el": "C",
     "x": 1.837,
     "y": -0.716,
     "z": 0.486
    },
    {
     "el": "C",
     "x": 3.002,
     "y": -0.637,
     "z": -0.284
    },
    {
     "el": "C",
     "x": 3.152,
     "y": 0.389,
     "z": -1.214
    },
    {
     "el": "C",
     "x": 2.143,
     "y": 1.338,
     "z": -1.365
    },
    {
     "el": "C",
     "x": 0.976,
     "y": 1.261,
     "z": -0.593
    },
    {
     "el": "Cl",
     "x": -0.182,
     "y": 2.536,
     "z": -0.781
    },
    {
     "el": "C",
     "x": 0.8,
     "y": 0.228,
     "z": 0.349
    },
    {
     "el": "N",
     "x": -0.403,
     "y": 0.078,
     "z": 1.093
    },
    {
     "el": "C",
     "x": -1.567,
     "y": -0.264,
     "z": 0.472
    },
    {
     "el": "N",
     "x": -1.8,
     "y": -0.439,
     "z": -0.797
    },
    {
     "el": "C",
     "x": -3.237,
     "y": -0.813,
     "z": -0.858
    },
    {
     "el": "C",
     "x": -3.815,
     "y": -0.514,
     "z": 0.526
    },
    {
     "el": "N",
     "x": -2.613,
     "y": -0.436,
     "z": 1.333
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     2
    ],
    [
     2,
     3,
     2
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     2
    ],
    [
     5,
     6,
     1
    ],
    [
     5,
     7,
     2
    ],
    [
     7,
     8,
     1
    ],
    [
     8,
     9,
     1
    ],
    [
     9,
     10,
     2
    ],
    [
     10,
     11,
     1
    ],
    [
     11,
     12,
     1
    ],
    [
     12,
     13,
     1
    ],
    [
     7,
     1,
     2
    ],
    [
     13,
     9,
     1
    ]
   ]
  },
  "KTEIFNKAUNYNJU-GFCCVEGCSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 3.548,
     "y": -2.704,
     "z": 1.287
    },
    {
     "el": "C",
     "x": 2.411,
     "y": -1.916,
     "z": 0.629
    },
    {
     "el": "O",
     "x": 2.24,
     "y": -2.445,
     "z": -0.696
    },
    {
     "el": "C",
     "x": 1.51,
     "y": -1.739,
     "z": -1.618
    },
    {
     "el": "C",
     "x": 0.941,
     "y": -0.484,
     "z": -1.42
    },
    {
     "el": "C",
     "x": 0.182,
     "y": 0.109,
     "z": -2.434
    },
    {
     "el": "C",
     "x": -0.464,
     "y": 1.389,
     "z": -2.231
    },
    {
     "el": "C",
     "x": -0.739,
     "y": 2.455,
     "z": -3.112
    },
    {
     "el": "N",
     "x": -1.366,
     "y": 3.471,
     "z": -2.512
    },
    {
     "el": "N",
     "x": -1.513,
     "y": 3.054,
     "z": -1.237
    },
    {
     "el": "C",
     "x": -2.152,
     "y": 3.939,
     "z": -0.263
    },
    {
     "el": "C",
     "x": -3.233,
     "y": 3.239,
     "z": 0.584
    },
    {
     "el": "C",
     "x": -2.839,
     "y": 3.104,
     "z": 2.056
    },
    {
     "el": "N",
     "x": -1.444,
     "y": 2.711,
     "z": 2.172
    },
    {
     "el": "C",
     "x": -0.524,
     "y": 3.741,
     "z": 1.688
    },
    {
     "el": "C",
     "x": -1.117,
     "y": 4.654,
     "z": 0.612
    },
    {
     "el": "C",
     "x": -0.996,
     "y": 1.806,
     "z": -1.03
    },
    {
     "el": "C",
     "x": 0.063,
     "y": -0.584,
     "z": -3.631
    },
    {
     "el": "N",
     "x": 0.616,
     "y": -1.797,
     "z": -3.866
    },
    {
     "el": "C",
     "x": 1.319,
     "y": -2.361,
     "z": -2.866
    },
    {
     "el": "N",
     "x": 1.859,
     "y": -3.642,
     "z": -3.101
    },
    {
     "el": "C",
     "x": 1.156,
     "y": -1.98,
     "z": 1.497
    },
    {
     "el": "C",
     "x": 0.279,
     "y": -3.088,
     "z": 1.495
    },
    {
     "el": "Cl",
     "x": 0.559,
     "y": -4.519,
     "z": 0.563
    },
    {
     "el": "C",
     "x": -0.88,
     "y": -3.1,
     "z": 2.288
    },
    {
     "el": "C",
     "x": -1.185,
     "y": -2.022,
     "z": 3.112
    },
    {
     "el": "C",
     "x": -0.32,
     "y": -0.939,
     "z": 3.154
    },
    {
     "el": "F",
     "x": -0.616,
     "y": 0.079,
     "z": 3.977
    },
    {
     "el": "C",
     "x": 0.839,
     "y": -0.91,
     "z": 2.369
    },
    {
     "el": "Cl",
     "x": 1.866,
     "y": 0.477,
     "z": 2.537
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     1
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     2
    ],
    [
     5,
     6,
     1
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     2
    ],
    [
     9,
     10,
     1
    ],
    [
     10,
     11,
     1
    ],
    [
     11,
     12,
     1
    ],
    [
     12,
     13,
     1
    ],
    [
     13,
     14,
     1
    ],
    [
     14,
     15,
     1
    ],
    [
     9,
     16,
     2
    ],
    [
     5,
     17,
     2
    ],
    [
     17,
     18,
     2
    ],
    [
     18,
     19,
     2
    ],
    [
     19,
     20,
     1
    ],
    [
     1,
     21,
     1
    ],
    [
     21,
     22,
     2
    ],
    [
     22,
     23,
     1
    ],
    [
     22,
     24,
     2
    ],
    [
     24,
     25,
     2
    ],
    [
     25,
     26,
     2
    ],
    [
     26,
     27,
     1
    ],
    [
     26,
     28,
     2
    ],
    [
     28,
     29,
     1
    ],
    [
     19,
     3,
     2
    ],
    [
     28,
     21,
     2
    ],
    [
     16,
     6,
     2
    ],
    [
     15,
     10,
     1
    ]
   ]
  },
  "XZMCDFZZKTWFGF-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "N",
     "x": 1.121,
     "y": 0.378,
     "z": -0.277
    },
    {
     "el": "C",
     "x": 0.053,
     "y": 0.018,
     "z": -0.02
    },
    {
     "el": "N",
     "x": -1.174,
     "y": -0.396,
     "z": 0.297
    }
   ],
   "bonds": [
    [
     0,
     1,
     3
    ],
    [
     1,
     2,
     1
    ]
   ]
  },
  "NUKYPUAOHBNCPY-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "N",
     "x": 2.398,
     "y": -0.13,
     "z": -0.038
    },
    {
     "el": "C",
     "x": 1.005,
     "y": -0.02,
     "z": 0.056
    },
    {
     "el": "C",
     "x": 0.343,
     "y": 1.063,
     "z": -0.517
    },
    {
     "el": "C",
     "x": -1.044,
     "y": 1.078,
     "z": -0.507
    },
    {
     "el": "N",
     "x": -1.803,
     "y": 0.083,
     "z": -0.003
    },
    {
     "el": "C",
     "x": -1.14,
     "y": -0.985,
     "z": 0.488
    },
    {
     "el": "C",
     "x": 0.242,
     "y": -1.088,
     "z": 0.521
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     2
    ],
    [
     2,
     3,
     2
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     2
    ],
    [
     5,
     6,
     2
    ],
    [
     6,
     1,
     2
    ]
   ]
  },
  "XKFTZKGMDDZMJI-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": -6.474,
     "y": -3.686,
     "z": 0.6
    },
    {
     "el": "O",
     "x": -6.732,
     "y": -2.596,
     "z": -0.272
    },
    {
     "el": "C",
     "x": -5.984,
     "y": -1.426,
     "z": 0.061
    },
    {
     "el": "C",
     "x": -4.45,
     "y": -1.508,
     "z": -0.223
    },
    {
     "el": "O",
     "x": -3.964,
     "y": -2.426,
     "z": -0.89
    },
    {
     "el": "N",
     "x": -3.638,
     "y": -0.539,
     "z": 0.34
    },
    {
     "el": "C",
     "x": -4.091,
     "y": 0.655,
     "z": 1.101
    },
    {
     "el": "C",
     "x": -2.79,
     "y": 1.227,
     "z": 1.414
    },
    {
     "el": "N",
     "x": -2.323,
     "y": 2.294,
     "z": 2.084
    },
    {
     "el": "N",
     "x": -0.97,
     "y": 2.35,
     "z": 2.041
    },
    {
     "el": "C",
     "x": -0.601,
     "y": 1.28,
     "z": 1.31
    },
    {
     "el": "N",
     "x": 0.738,
     "y": 1.084,
     "z": 1.085
    },
    {
     "el": "C",
     "x": 1.293,
     "y": 0.035,
     "z": 0.393
    },
    {
     "el": "O",
     "x": 0.684,
     "y": -0.914,
     "z": -0.088
    },
    {
     "el": "C",
     "x": 2.778,
     "y": 0.072,
     "z": 0.266
    },
    {
     "el": "C",
     "x": 3.472,
     "y": -1.135,
     "z": 0.192
    },
    {
     "el": "C",
     "x": 4.869,
     "y": -1.141,
     "z": 0.074
    },
    {
     "el": "C",
     "x": 5.618,
     "y": 0.045,
     "z": 0.013
    },
    {
     "el": "N",
     "x": 6.997,
     "y": 0.032,
     "z": -0.103
    },
    {
     "el": "C",
     "x": 7.75,
     "y": 1.202,
     "z": -0.588
    },
    {
     "el": "C",
     "x": 9.082,
     "y": 0.762,
     "z": -1.239
    },
    {
     "el": "N",
     "x": 9.99,
     "y": 0.033,
     "z": -0.328
    },
    {
     "el": "C",
     "x": 10.918,
     "y": -0.8,
     "z": -1.088
    },
    {
     "el": "C",
     "x": 9.234,
     "y": -0.754,
     "z": 0.668
    },
    {
     "el": "C",
     "x": 7.794,
     "y": -1.152,
     "z": 0.262
    },
    {
     "el": "C",
     "x": 4.89,
     "y": 1.245,
     "z": 0.07
    },
    {
     "el": "C",
     "x": 3.492,
     "y": 1.269,
     "z": 0.191
    },
    {
     "el": "C",
     "x": -1.722,
     "y": 0.556,
     "z": 0.903
    },
    {
     "el": "C",
     "x": -2.155,
     "y": -0.623,
     "z": 0.143
    },
    {
     "el": "C",
     "x": -6.649,
     "y": -0.288,
     "z": -0.7
    },
    {
     "el": "C",
     "x": -6.386,
     "y": -0.074,
     "z": -2.062
    },
    {
     "el": "C",
     "x": -7.002,
     "y": 0.974,
     "z": -2.748
    },
    {
     "el": "C",
     "x": -7.9,
     "y": 1.809,
     "z": -2.087
    },
    {
     "el": "C",
     "x": -8.192,
     "y": 1.592,
     "z": -0.743
    },
    {
     "el": "C",
     "x": -7.577,
     "y": 0.546,
     "z": -0.053
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     1
    ],
    [
     3,
     4,
     2
    ],
    [
     3,
     5,
     1
    ],
    [
     5,
     6,
     1
    ],
    [
     6,
     7,
     1
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     2
    ],
    [
     9,
     10,
     2
    ],
    [
     10,
     11,
     1
    ],
    [
     11,
     12,
     1
    ],
    [
     12,
     13,
     2
    ],
    [
     12,
     14,
     1
    ],
    [
     14,
     15,
     2
    ],
    [
     15,
     16,
     2
    ],
    [
     16,
     17,
     2
    ],
    [
     17,
     18,
     1
    ],
    [
     18,
     19,
     1
    ],
    [
     19,
     20,
     1
    ],
    [
     20,
     21,
     1
    ],
    [
     21,
     22,
     1
    ],
    [
     21,
     23,
     1
    ],
    [
     23,
     24,
     1
    ],
    [
     17,
     25,
     2
    ],
    [
     25,
     26,
     2
    ],
    [
     10,
     27,
     2
    ],
    [
     27,
     28,
     1
    ],
    [
     2,
     29,
     1
    ],
    [
     29,
     30,
     2
    ],
    [
     30,
     31,
     2
    ],
    [
     31,
     32,
     2
    ],
    [
     32,
     33,
     2
    ],
    [
     33,
     34,
     2
    ],
    [
     28,
     5,
     1
    ],
    [
     34,
     29,
     2
    ],
    [
     27,
     7,
     2
    ],
    [
     26,
     14,
     2
    ],
    [
     24,
     18,
     1
    ]
   ]
  },
  "MQJKPEGWNLWLTK-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "N",
     "x": -4.742,
     "y": 1.509,
     "z": -1.166
    },
    {
     "el": "C",
     "x": -3.69,
     "y": 0.786,
     "z": -0.592
    },
    {
     "el": "C",
     "x": -2.815,
     "y": 1.411,
     "z": 0.302
    },
    {
     "el": "C",
     "x": -1.69,
     "y": 0.74,
     "z": 0.789
    },
    {
     "el": "C",
     "x": -1.416,
     "y": -0.552,
     "z": 0.338
    },
    {
     "el": "S",
     "x": 0.024,
     "y": -1.396,
     "z": 0.948
    },
    {
     "el": "O",
     "x": -0.017,
     "y": -1.283,
     "z": 2.395
    },
    {
     "el": "O",
     "x": 0.087,
     "y": -2.698,
     "z": 0.309
    },
    {
     "el": "C",
     "x": 1.434,
     "y": -0.483,
     "z": 0.366
    },
    {
     "el": "C",
     "x": 2.269,
     "y": 0.171,
     "z": 1.272
    },
    {
     "el": "C",
     "x": 3.365,
     "y": 0.893,
     "z": 0.794
    },
    {
     "el": "C",
     "x": 3.66,
     "y": 0.928,
     "z": -0.573
    },
    {
     "el": "N",
     "x": 4.685,
     "y": 1.752,
     "z": -1.05
    },
    {
     "el": "C",
     "x": 2.785,
     "y": 0.306,
     "z": -1.469
    },
    {
     "el": "C",
     "x": 1.685,
     "y": -0.421,
     "z": -1.006
    },
    {
     "el": "C",
     "x": -2.252,
     "y": -1.174,
     "z": -0.591
    },
    {
     "el": "C",
     "x": -3.372,
     "y": -0.49,
     "z": -1.069
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     2
    ],
    [
     2,
     3,
     2
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     2
    ],
    [
     5,
     7,
     2
    ],
    [
     5,
     8,
     1
    ],
    [
     8,
     9,
     2
    ],
    [
     9,
     10,
     2
    ],
    [
     10,
     11,
     2
    ],
    [
     11,
     12,
     1
    ],
    [
     11,
     13,
     2
    ],
    [
     13,
     14,
     2
    ],
    [
     4,
     15,
     2
    ],
    [
     15,
     16,
     2
    ],
    [
     16,
     1,
     2
    ],
    [
     14,
     8,
     2
    ]
   ]
  },
  "STQGQHZAVUOBTE-VGBVRHCVSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 4.753,
     "y": -4.809,
     "z": -2.173
    },
    {
     "el": "O",
     "x": 4.026,
     "y": -3.663,
     "z": -1.753
    },
    {
     "el": "C",
     "x": 4.718,
     "y": -2.561,
     "z": -1.329
    },
    {
     "el": "C",
     "x": 6.117,
     "y": -2.526,
     "z": -1.238
    },
    {
     "el": "C",
     "x": 6.776,
     "y": -1.382,
     "z": -0.79
    },
    {
     "el": "C",
     "x": 6.043,
     "y": -0.26,
     "z": -0.425
    },
    {
     "el": "C",
     "x": 4.644,
     "y": -0.28,
     "z": -0.508
    },
    {
     "el": "C",
     "x": 3.972,
     "y": -1.419,
     "z": -0.96
    },
    {
     "el": "C",
     "x": 2.486,
     "y": -1.38,
     "z": -1.041
    },
    {
     "el": "O",
     "x": 1.826,
     "y": -2.314,
     "z": -1.488
    },
    {
     "el": "C",
     "x": 1.742,
     "y": -0.183,
     "z": -0.582
    },
    {
     "el": "C",
     "x": 0.334,
     "y": -0.158,
     "z": -0.61
    },
    {
     "el": "O",
     "x": -0.394,
     "y": -1.221,
     "z": -1.091
    },
    {
     "el": "C",
     "x": -0.395,
     "y": 0.963,
     "z": -0.164
    },
    {
     "el": "C",
     "x": 0.31,
     "y": 2.089,
     "z": 0.304
    },
    {
     "el": "C",
     "x": 1.716,
     "y": 2.069,
     "z": 0.295
    },
    {
     "el": "O",
     "x": 2.354,
     "y": 3.215,
     "z": 0.706
    },
    {
     "el": "C",
     "x": 2.43,
     "y": 0.935,
     "z": -0.128
    },
    {
     "el": "C",
     "x": 3.903,
     "y": 0.928,
     "z": -0.106
    },
    {
     "el": "O",
     "x": 4.507,
     "y": 1.936,
     "z": 0.253
    },
    {
     "el": "C",
     "x": -0.404,
     "y": 3.349,
     "z": 0.758
    },
    {
     "el": "C",
     "x": -1.901,
     "y": 3.173,
     "z": 1.03
    },
    {
     "el": "O",
     "x": -2.047,
     "y": 2.569,
     "z": 2.324
    },
    {
     "el": "C",
     "x": -2.662,
     "y": 4.515,
     "z": 1.103
    },
    {
     "el": "C",
     "x": -2.312,
     "y": 5.612,
     "z": 0.13
    },
    {
     "el": "O",
     "x": -3.577,
     "y": 4.68,
     "z": 1.918
    },
    {
     "el": "C",
     "x": -2.552,
     "y": 2.31,
     "z": -0.053
    },
    {
     "el": "C",
     "x": -1.913,
     "y": 0.922,
     "z": -0.164
    },
    {
     "el": "O",
     "x": -2.328,
     "y": 0.118,
     "z": 0.942
    },
    {
     "el": "C",
     "x": -3.303,
     "y": -0.859,
     "z": 0.586
    },
    {
     "el": "C",
     "x": -3.563,
     "y": -1.713,
     "z": 1.831
    },
    {
     "el": "C",
     "x": -4.959,
     "y": -2.351,
     "z": 1.815
    },
    {
     "el": "N",
     "x": -4.954,
     "y": -3.628,
     "z": 2.558
    },
    {
     "el": "C",
     "x": -5.459,
     "y": -2.539,
     "z": 0.373
    },
    {
     "el": "O",
     "x": -4.601,
     "y": -3.475,
     "z": -0.292
    },
    {
     "el": "C",
     "x": -5.481,
     "y": -1.168,
     "z": -0.344
    },
    {
     "el": "C",
     "x": -5.335,
     "y": -1.259,
     "z": -1.859
    },
    {
     "el": "O",
     "x": -4.515,
     "y": -0.236,
     "z": 0.172
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     2
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     2
    ],
    [
     5,
     6,
     2
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     1
    ],
    [
     8,
     9,
     2
    ],
    [
     8,
     10,
     1
    ],
    [
     10,
     11,
     2
    ],
    [
     11,
     12,
     1
    ],
    [
     11,
     13,
     2
    ],
    [
     13,
     14,
     2
    ],
    [
     14,
     15,
     2
    ],
    [
     15,
     16,
     1
    ],
    [
     15,
     17,
     2
    ],
    [
     17,
     18,
     1
    ],
    [
     18,
     19,
     2
    ],
    [
     14,
     20,
     1
    ],
    [
     20,
     21,
     1
    ],
    [
     21,
     22,
     1
    ],
    [
     21,
     23,
     1
    ],
    [
     23,
     24,
     1
    ],
    [
     23,
     25,
     2
    ],
    [
     21,
     26,
     1
    ],
    [
     26,
     27,
     1
    ],
    [
     27,
     28,
     1
    ],
    [
     28,
     29,
     1
    ],
    [
     29,
     30,
     1
    ],
    [
     30,
     31,
     1
    ],
    [
     31,
     32,
     1
    ],
    [
     31,
     33,
     1
    ],
    [
     33,
     34,
     1
    ],
    [
     33,
     35,
     1
    ],
    [
     35,
     36,
     1
    ],
    [
     35,
     37,
     1
    ],
    [
     7,
     2,
     2
    ],
    [
     17,
     10,
     2
    ],
    [
     37,
     29,
     1
    ],
    [
     18,
     6,
     1
    ],
    [
     27,
     13,
     1
    ]
   ]
  },
  "XAUDJQYHKZQPEU-KVQBGUIXSA-N": {
   "atoms": [
    {
     "el": "N",
     "x": 4.591,
     "y": 0.693,
     "z": 0.409
    },
    {
     "el": "C",
     "x": 3.315,
     "y": 0.352,
     "z": 0.112
    },
    {
     "el": "N",
     "x": 2.567,
     "y": 1.278,
     "z": -0.532
    },
    {
     "el": "C",
     "x": 1.315,
     "y": 1.021,
     "z": -0.658
    },
    {
     "el": "N",
     "x": 0.72,
     "y": -0.107,
     "z": -0.194
    },
    {
     "el": "C",
     "x": -0.648,
     "y": -0.414,
     "z": -0.574
    },
    {
     "el": "C",
     "x": -1.4,
     "y": -1.352,
     "z": 0.372
    },
    {
     "el": "C",
     "x": -2.838,
     "y": -0.983,
     "z": 0.112
    },
    {
     "el": "O",
     "x": -3.271,
     "y": -1.63,
     "z": -1.085
    },
    {
     "el": "C",
     "x": -2.76,
     "y": 0.522,
     "z": -0.115
    },
    {
     "el": "C",
     "x": -2.967,
     "y": 1.324,
     "z": 1.171
    },
    {
     "el": "O",
     "x": -2.88,
     "y": 2.721,
     "z": 0.892
    },
    {
     "el": "O",
     "x": -1.419,
     "y": 0.808,
     "z": -0.588
    },
    {
     "el": "C",
     "x": 1.583,
     "y": -1.128,
     "z": 0.123
    },
    {
     "el": "O",
     "x": 1.23,
     "y": -2.305,
     "z": 0.093
    },
    {
     "el": "N",
     "x": 2.863,
     "y": -0.8,
     "z": 0.46
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     2
    ],
    [
     2,
     3,
     2
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     1
    ],
    [
     6,
     7,
     1
    ],
    [
     7,
     8,
     1
    ],
    [
     7,
     9,
     1
    ],
    [
     9,
     10,
     1
    ],
    [
     10,
     11,
     1
    ],
    [
     9,
     12,
     1
    ],
    [
     4,
     13,
     2
    ],
    [
     13,
     14,
     2
    ],
    [
     13,
     15,
     2
    ],
    [
     15,
     1,
     2
    ],
    [
     12,
     5,
     1
    ]
   ]
  },
  "BOFQWVMAQOTZIW-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "O",
     "x": 6.373,
     "y": 0.151,
     "z": 0.96
    },
    {
     "el": "C",
     "x": 5.651,
     "y": -0.635,
     "z": 0.374
    },
    {
     "el": "O",
     "x": 6.152,
     "y": -1.719,
     "z": -0.244
    },
    {
     "el": "C",
     "x": 4.177,
     "y": -0.531,
     "z": 0.25
    },
    {
     "el": "C",
     "x": 3.42,
     "y": -1.474,
     "z": -0.45
    },
    {
     "el": "C",
     "x": 2.031,
     "y": -1.332,
     "z": -0.541
    },
    {
     "el": "C",
     "x": 1.381,
     "y": -0.237,
     "z": 0.057
    },
    {
     "el": "N",
     "x": -0.039,
     "y": -0.134,
     "z": -0.05
    },
    {
     "el": "N",
     "x": -0.762,
     "y": -1.244,
     "z": -0.385
    },
    {
     "el": "C",
     "x": -2.024,
     "y": -0.862,
     "z": -0.145
    },
    {
     "el": "C",
     "x": -3.173,
     "y": -1.752,
     "z": -0.298
    },
    {
     "el": "C",
     "x": -4.466,
     "y": -1.263,
     "z": -0.047
    },
    {
     "el": "C",
     "x": -5.585,
     "y": -2.091,
     "z": -0.182
    },
    {
     "el": "C",
     "x": -5.426,
     "y": -3.42,
     "z": -0.57
    },
    {
     "el": "C",
     "x": -4.151,
     "y": -3.923,
     "z": -0.824
    },
    {
     "el": "C",
     "x": -3.037,
     "y": -3.095,
     "z": -0.689
    },
    {
     "el": "O",
     "x": -1.823,
     "y": -3.674,
     "z": -0.96
    },
    {
     "el": "N",
     "x": -2.148,
     "y": 0.441,
     "z": 0.251
    },
    {
     "el": "C",
     "x": -0.915,
     "y": 0.916,
     "z": 0.213
    },
    {
     "el": "C",
     "x": -0.59,
     "y": 2.332,
     "z": 0.379
    },
    {
     "el": "C",
     "x": -1.095,
     "y": 3.022,
     "z": 1.49
    },
    {
     "el": "C",
     "x": -0.819,
     "y": 4.379,
     "z": 1.672
    },
    {
     "el": "C",
     "x": -0.046,
     "y": 5.064,
     "z": 0.735
    },
    {
     "el": "C",
     "x": 0.443,
     "y": 4.4,
     "z": -0.389
    },
    {
     "el": "C",
     "x": 0.164,
     "y": 3.044,
     "z": -0.567
    },
    {
     "el": "O",
     "x": 0.629,
     "y": 2.397,
     "z": -1.68
    },
    {
     "el": "C",
     "x": 2.143,
     "y": 0.693,
     "z": 0.776
    },
    {
     "el": "C",
     "x": 3.533,
     "y": 0.548,
     "z": 0.865
    }
   ],
   "bonds": [
    [
     0,
     1,
     2
    ],
    [
     1,
     2,
     1
    ],
    [
     1,
     3,
     1
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     2
    ],
    [
     5,
     6,
     2
    ],
    [
     6,
     7,
     1
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     2
    ],
    [
     9,
     10,
     1
    ],
    [
     10,
     11,
     2
    ],
    [
     11,
     12,
     2
    ],
    [
     12,
     13,
     2
    ],
    [
     13,
     14,
     2
    ],
    [
     14,
     15,
     2
    ],
    [
     15,
     16,
     1
    ],
    [
     9,
     17,
     2
    ],
    [
     17,
     18,
     2
    ],
    [
     18,
     19,
     1
    ],
    [
     19,
     20,
     2
    ],
    [
     20,
     21,
     2
    ],
    [
     21,
     22,
     2
    ],
    [
     22,
     23,
     2
    ],
    [
     23,
     24,
     2
    ],
    [
     24,
     25,
     1
    ],
    [
     6,
     26,
     2
    ],
    [
     26,
     27,
     2
    ],
    [
     27,
     3,
     2
    ],
    [
     18,
     7,
     2
    ],
    [
     24,
     19,
     2
    ],
    [
     15,
     10,
     2
    ]
   ]
  },
  "DYDCPNMLZGFQTM-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "N",
     "x": -4.577,
     "y": -2.523,
     "z": 1.716
    },
    {
     "el": "C",
     "x": -3.486,
     "y": -2.313,
     "z": 0.858
    },
    {
     "el": "N",
     "x": -2.879,
     "y": -1.111,
     "z": 0.907
    },
    {
     "el": "C",
     "x": -1.803,
     "y": -0.88,
     "z": 0.104
    },
    {
     "el": "N",
     "x": -1.173,
     "y": 0.413,
     "z": 0.145
    },
    {
     "el": "C",
     "x": -2.031,
     "y": 1.515,
     "z": 0.104
    },
    {
     "el": "C",
     "x": -1.744,
     "y": 2.744,
     "z": -0.35
    },
    {
     "el": "C",
     "x": -2.741,
     "y": 3.826,
     "z": -0.327
    },
    {
     "el": "O",
     "x": -2.519,
     "y": 5.023,
     "z": -0.339
    },
    {
     "el": "O",
     "x": -4.01,
     "y": 3.376,
     "z": -0.276
    },
    {
     "el": "C",
     "x": -0.384,
     "y": 2.94,
     "z": -0.894
    },
    {
     "el": "O",
     "x": -0.073,
     "y": 3.919,
     "z": -1.561
    },
    {
     "el": "C",
     "x": 0.626,
     "y": 1.893,
     "z": -0.605
    },
    {
     "el": "C",
     "x": 1.962,
     "y": 2.174,
     "z": -0.893
    },
    {
     "el": "C",
     "x": 2.936,
     "y": 1.248,
     "z": -0.563
    },
    {
     "el": "F",
     "x": 4.212,
     "y": 1.54,
     "z": -0.863
    },
    {
     "el": "C",
     "x": 2.633,
     "y": 0.046,
     "z": 0.101
    },
    {
     "el": "N",
     "x": 3.742,
     "y": -0.79,
     "z": 0.406
    },
    {
     "el": "C",
     "x": 3.85,
     "y": -2.2,
     "z": 0.119
    },
    {
     "el": "C",
     "x": 4.944,
     "y": -2.252,
     "z": 1.202
    },
    {
     "el": "O",
     "x": 6.314,
     "y": -2.12,
     "z": 0.751
    },
    {
     "el": "C",
     "x": 4.265,
     "y": -0.98,
     "z": 1.74
    },
    {
     "el": "C",
     "x": 1.274,
     "y": -0.214,
     "z": 0.408
    },
    {
     "el": "Cl",
     "x": 0.892,
     "y": -1.528,
     "z": 1.493
    },
    {
     "el": "C",
     "x": 0.237,
     "y": 0.667,
     "z": -0.021
    },
    {
     "el": "C",
     "x": -1.366,
     "y": -1.862,
     "z": -0.805
    },
    {
     "el": "F",
     "x": -0.36,
     "y": -1.622,
     "z": -1.66
    },
    {
     "el": "C",
     "x": -1.992,
     "y": -3.098,
     "z": -0.857
    },
    {
     "el": "C",
     "x": -3.059,
     "y": -3.323,
     "z": -0.008
    },
    {
     "el": "F",
     "x": -3.689,
     "y": -4.507,
     "z": -0.032
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     2
    ],
    [
     2,
     3,
     2
    ],
    [
     3,
     4,
     1
    ],
    [
     4,
     5,
     2
    ],
    [
     5,
     6,
     2
    ],
    [
     6,
     7,
     1
    ],
    [
     7,
     8,
     2
    ],
    [
     7,
     9,
     1
    ],
    [
     6,
     10,
     2
    ],
    [
     10,
     11,
     2
    ],
    [
     10,
     12,
     2
    ],
    [
     12,
     13,
     2
    ],
    [
     13,
     14,
     2
    ],
    [
     14,
     15,
     1
    ],
    [
     14,
     16,
     2
    ],
    [
     16,
     17,
     1
    ],
    [
     17,
     18,
     1
    ],
    [
     18,
     19,
     1
    ],
    [
     19,
     20,
     1
    ],
    [
     19,
     21,
     1
    ],
    [
     16,
     22,
     2
    ],
    [
     22,
     23,
     1
    ],
    [
     22,
     24,
     2
    ],
    [
     3,
     25,
     2
    ],
    [
     25,
     26,
     1
    ],
    [
     25,
     27,
     2
    ],
    [
     27,
     28,
     2
    ],
    [
     28,
     29,
     1
    ],
    [
     28,
     1,
     2
    ],
    [
     24,
     4,
     2
    ],
    [
     24,
     12,
     2
    ],
    [
     21,
     17,
     1
    ]
   ]
  },
  "CHIFCDOIPRCHCF-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "O",
     "x": 3.002,
     "y": -2.844,
     "z": 1.643
    },
    {
     "el": "C",
     "x": 2.409,
     "y": -2.02,
     "z": 0.946
    },
    {
     "el": "C",
     "x": 1.586,
     "y": -2.411,
     "z": -0.265
    },
    {
     "el": "N",
     "x": 0.19,
     "y": -2.037,
     "z": -0.084
    },
    {
     "el": "C",
     "x": -0.135,
     "y": -0.791,
     "z": -0.085
    },
    {
     "el": "C",
     "x": -1.581,
     "y": -0.493,
     "z": 0.085
    },
    {
     "el": "C",
     "x": -2.004,
     "y": 0.006,
     "z": 1.324
    },
    {
     "el": "C",
     "x": -3.354,
     "y": 0.286,
     "z": 1.533
    },
    {
     "el": "C",
     "x": -4.279,
     "y": 0.065,
     "z": 0.511
    },
    {
     "el": "C",
     "x": -3.856,
     "y": -0.437,
     "z": -0.723
    },
    {
     "el": "C",
     "x": -2.505,
     "y": -0.721,
     "z": -0.941
    },
    {
     "el": "Cl",
     "x": -2.035,
     "y": -1.287,
     "z": -2.502
    },
    {
     "el": "C",
     "x": 0.802,
     "y": 0.369,
     "z": -0.182
    },
    {
     "el": "C",
     "x": 0.373,
     "y": 1.512,
     "z": -0.88
    },
    {
     "el": "C",
     "x": 1.13,
     "y": 2.68,
     "z": -0.848
    },
    {
     "el": "Cl",
     "x": 0.589,
     "y": 4.073,
     "z": -1.699
    },
    {
     "el": "C",
     "x": 2.31,
     "y": 2.735,
     "z": -0.115
    },
    {
     "el": "C",
     "x": 2.75,
     "y": 1.6,
     "z": 0.569
    },
    {
     "el": "C",
     "x": 2.023,
     "y": 0.401,
     "z": 0.514
    },
    {
     "el": "N",
     "x": 2.585,
     "y": -0.686,
     "z": 1.2
    }
   ],
   "bonds": [
    [
     0,
     1,
     2
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     1
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     2
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     2
    ],
    [
     9,
     10,
     2
    ],
    [
     10,
     11,
     1
    ],
    [
     4,
     12,
     1
    ],
    [
     12,
     13,
     2
    ],
    [
     13,
     14,
     2
    ],
    [
     14,
     15,
     1
    ],
    [
     14,
     16,
     2
    ],
    [
     16,
     17,
     2
    ],
    [
     17,
     18,
     2
    ],
    [
     18,
     19,
     1
    ],
    [
     19,
     1,
     1
    ],
    [
     10,
     5,
     2
    ],
    [
     18,
     12,
     2
    ]
   ]
  },
  "HCYAFALTSJYZDH-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 5.777,
     "y": -0.69,
     "z": 2.169
    },
    {
     "el": "N",
     "x": 4.839,
     "y": -0.451,
     "z": 1.081
    },
    {
     "el": "C",
     "x": 3.456,
     "y": -0.489,
     "z": 1.558
    },
    {
     "el": "C",
     "x": 2.496,
     "y": -0.214,
     "z": 0.4
    },
    {
     "el": "C",
     "x": 1.041,
     "y": -0.282,
     "z": 0.877
    },
    {
     "el": "N",
     "x": 0.098,
     "y": 0.169,
     "z": -0.184
    },
    {
     "el": "C",
     "x": -0.639,
     "y": 1.319,
     "z": 0.215
    },
    {
     "el": "C",
     "x": 0.095,
     "y": 2.517,
     "z": 0.387
    },
    {
     "el": "C",
     "x": -0.512,
     "y": 3.724,
     "z": 0.735
    },
    {
     "el": "C",
     "x": -1.884,
     "y": 3.771,
     "z": 0.908
    },
    {
     "el": "C",
     "x": -2.636,
     "y": 2.611,
     "z": 0.737
    },
    {
     "el": "C",
     "x": -2.034,
     "y": 1.374,
     "z": 0.404
    },
    {
     "el": "C",
     "x": -2.982,
     "y": 0.203,
     "z": 0.264
    },
    {
     "el": "C",
     "x": -2.402,
     "y": -1.175,
     "z": 0.557
    },
    {
     "el": "C",
     "x": -1.552,
     "y": -1.637,
     "z": -0.591
    },
    {
     "el": "C",
     "x": -1.938,
     "y": -2.761,
     "z": -1.342
    },
    {
     "el": "C",
     "x": -1.177,
     "y": -3.185,
     "z": -2.43
    },
    {
     "el": "C",
     "x": -0.027,
     "y": -2.489,
     "z": -2.781
    },
    {
     "el": "C",
     "x": 0.364,
     "y": -1.377,
     "z": -2.035
    },
    {
     "el": "C",
     "x": -0.383,
     "y": -0.939,
     "z": -0.928
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     1
    ],
    [
     3,
     4,
     1
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     1
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     2
    ],
    [
     9,
     10,
     2
    ],
    [
     10,
     11,
     2
    ],
    [
     11,
     12,
     1
    ],
    [
     12,
     13,
     1
    ],
    [
     13,
     14,
     1
    ],
    [
     14,
     15,
     2
    ],
    [
     15,
     16,
     2
    ],
    [
     16,
     17,
     2
    ],
    [
     17,
     18,
     2
    ],
    [
     18,
     19,
     2
    ],
    [
     19,
     5,
     1
    ],
    [
     11,
     6,
     2
    ],
    [
     19,
     14,
     2
    ]
   ]
  },
  "AKPLHCDWDRPJGD-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "O",
     "x": 3.21,
     "y": -2.931,
     "z": -0.398
    },
    {
     "el": "C",
     "x": 2.481,
     "y": -2.02,
     "z": -0.002
    },
    {
     "el": "C",
     "x": 1.492,
     "y": -2.197,
     "z": 1.137
    },
    {
     "el": "N",
     "x": 0.128,
     "y": -1.98,
     "z": 0.675
    },
    {
     "el": "C",
     "x": -0.242,
     "y": -0.798,
     "z": 0.316
    },
    {
     "el": "C",
     "x": -1.654,
     "y": -0.655,
     "z": -0.167
    },
    {
     "el": "C",
     "x": -1.967,
     "y": 0.154,
     "z": -1.267
    },
    {
     "el": "C",
     "x": -3.292,
     "y": 0.266,
     "z": -1.694
    },
    {
     "el": "C",
     "x": -4.301,
     "y": -0.435,
     "z": -1.035
    },
    {
     "el": "C",
     "x": -3.99,
     "y": -1.258,
     "z": 0.047
    },
    {
     "el": "C",
     "x": -2.667,
     "y": -1.374,
     "z": 0.478
    },
    {
     "el": "C",
     "x": 0.63,
     "y": 0.416,
     "z": 0.334
    },
    {
     "el": "C",
     "x": 0.065,
     "y": 1.63,
     "z": 0.763
    },
    {
     "el": "C",
     "x": 0.778,
     "y": 2.818,
     "z": 0.631
    },
    {
     "el": "Cl",
     "x": 0.072,
     "y": 4.3,
     "z": 1.142
    },
    {
     "el": "C",
     "x": 2.049,
     "y": 2.817,
     "z": 0.067
    },
    {
     "el": "C",
     "x": 2.627,
     "y": 1.611,
     "z": -0.336
    },
    {
     "el": "C",
     "x": 1.942,
     "y": 0.398,
     "z": -0.166
    },
    {
     "el": "N",
     "x": 2.64,
     "y": -0.763,
     "z": -0.526
    }
   ],
   "bonds": [
    [
     0,
     1,
     2
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     1
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     2
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     2
    ],
    [
     9,
     10,
     2
    ],
    [
     4,
     11,
     1
    ],
    [
     11,
     12,
     2
    ],
    [
     12,
     13,
     2
    ],
    [
     13,
     14,
     1
    ],
    [
     13,
     15,
     2
    ],
    [
     15,
     16,
     2
    ],
    [
     16,
     17,
     2
    ],
    [
     17,
     18,
     1
    ],
    [
     18,
     1,
     1
    ],
    [
     10,
     5,
     2
    ],
    [
     17,
     11,
     2
    ]
   ]
  },
  "BMKDZUISNHGIBY-ZETCQYMHSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": -0.146,
     "y": -1.213,
     "z": 1.454
    },
    {
     "el": "C",
     "x": -0.417,
     "y": 0.0,
     "z": 0.557
    },
    {
     "el": "C",
     "x": 0.449,
     "y": -0.005,
     "z": -0.75
    },
    {
     "el": "N",
     "x": 1.916,
     "y": 0.055,
     "z": -0.681
    },
    {
     "el": "C",
     "x": 2.575,
     "y": -1.244,
     "z": -0.506
    },
    {
     "el": "C",
     "x": 4.091,
     "y": -1.107,
     "z": -0.659
    },
    {
     "el": "O",
     "x": 4.821,
     "y": -2.075,
     "z": -0.867
    },
    {
     "el": "N",
     "x": 4.623,
     "y": 0.142,
     "z": -0.462
    },
    {
     "el": "C",
     "x": 3.956,
     "y": 1.204,
     "z": 0.096
    },
    {
     "el": "O",
     "x": 4.572,
     "y": 2.178,
     "z": 0.524
    },
    {
     "el": "C",
     "x": 2.441,
     "y": 1.064,
     "z": 0.246
    },
    {
     "el": "N",
     "x": -1.848,
     "y": 0.182,
     "z": 0.205
    },
    {
     "el": "C",
     "x": -2.636,
     "y": 0.738,
     "z": 1.324
    },
    {
     "el": "C",
     "x": -4.065,
     "y": 1.056,
     "z": 0.882
    },
    {
     "el": "O",
     "x": -4.797,
     "y": 1.811,
     "z": 1.52
    },
    {
     "el": "N",
     "x": -4.534,
     "y": 0.387,
     "z": -0.219
    },
    {
     "el": "C",
     "x": -3.935,
     "y": -0.709,
     "z": -0.783
    },
    {
     "el": "O",
     "x": -4.555,
     "y": -1.439,
     "z": -1.555
    },
    {
     "el": "C",
     "x": -2.511,
     "y": -1.026,
     "z": -0.326
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     1
    ],
    [
     3,
     4,
     1
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     2
    ],
    [
     5,
     7,
     1
    ],
    [
     7,
     8,
     1
    ],
    [
     8,
     9,
     2
    ],
    [
     8,
     10,
     1
    ],
    [
     1,
     11,
     1
    ],
    [
     11,
     12,
     1
    ],
    [
     12,
     13,
     1
    ],
    [
     13,
     14,
     2
    ],
    [
     13,
     15,
     1
    ],
    [
     15,
     16,
     1
    ],
    [
     16,
     17,
     2
    ],
    [
     16,
     18,
     1
    ],
    [
     10,
     3,
     1
    ],
    [
     18,
     11,
     1
    ]
   ]
  },
  "VTMVHDZWSFQSQP-VBNZEHGJSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 0.079,
     "y": -1.873,
     "z": -1.817
    },
    {
     "el": "C",
     "x": -0.284,
     "y": -0.793,
     "z": -0.756
    },
    {
     "el": "C",
     "x": -1.072,
     "y": -1.491,
     "z": 0.399
    },
    {
     "el": "C",
     "x": -2.572,
     "y": -1.733,
     "z": 0.229
    },
    {
     "el": "C",
     "x": -3.461,
     "y": -0.729,
     "z": 0.965
    },
    {
     "el": "C",
     "x": -3.451,
     "y": 0.725,
     "z": 0.488
    },
    {
     "el": "C",
     "x": -2.115,
     "y": 1.451,
     "z": 0.643
    },
    {
     "el": "C",
     "x": -1.254,
     "y": 1.605,
     "z": -0.63
    },
    {
     "el": "C",
     "x": 0.124,
     "y": 2.188,
     "z": -0.27
    },
    {
     "el": "C",
     "x": 1.156,
     "y": 1.162,
     "z": 0.14
    },
    {
     "el": "C",
     "x": 2.33,
     "y": 1.643,
     "z": 0.751
    },
    {
     "el": "C",
     "x": 3.341,
     "y": 0.772,
     "z": 1.145
    },
    {
     "el": "C",
     "x": 3.185,
     "y": -0.587,
     "z": 0.935
    },
    {
     "el": "O",
     "x": 4.188,
     "y": -1.413,
     "z": 1.349
    },
    {
     "el": "C",
     "x": 2.037,
     "y": -1.088,
     "z": 0.324
    },
    {
     "el": "C",
     "x": 1.007,
     "y": -0.223,
     "z": -0.107
    },
    {
     "el": "C",
     "x": -1.014,
     "y": 0.372,
     "z": -1.519
    },
    {
     "el": "N",
     "x": -2.224,
     "y": 0.012,
     "z": -2.269
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     1
    ],
    [
     3,
     4,
     1
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     1
    ],
    [
     6,
     7,
     1
    ],
    [
     7,
     8,
     1
    ],
    [
     8,
     9,
     1
    ],
    [
     9,
     10,
     2
    ],
    [
     10,
     11,
     2
    ],
    [
     11,
     12,
     2
    ],
    [
     12,
     13,
     1
    ],
    [
     12,
     14,
     2
    ],
    [
     14,
     15,
     2
    ],
    [
     7,
     16,
     1
    ],
    [
     16,
     17,
     1
    ],
    [
     15,
     1,
     1
    ],
    [
     16,
     1,
     1
    ],
    [
     15,
     9,
     2
    ]
   ]
  },
  "AAOVKJBEBIDNHE-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": -3.318,
     "y": -0.922,
     "z": 1.729
    },
    {
     "el": "N",
     "x": -2.325,
     "y": -0.941,
     "z": 0.664
    },
    {
     "el": "C",
     "x": -2.081,
     "y": -2.181,
     "z": 0.059
    },
    {
     "el": "O",
     "x": -2.61,
     "y": -3.223,
     "z": 0.456
    },
    {
     "el": "C",
     "x": -1.195,
     "y": -2.189,
     "z": -1.179
    },
    {
     "el": "N",
     "x": 0.182,
     "y": -1.908,
     "z": -0.789
    },
    {
     "el": "C",
     "x": 0.469,
     "y": -0.712,
     "z": -0.4
    },
    {
     "el": "C",
     "x": 1.873,
     "y": -0.457,
     "z": 0.056
    },
    {
     "el": "C",
     "x": 2.147,
     "y": 0.421,
     "z": 1.113
    },
    {
     "el": "C",
     "x": 3.466,
     "y": 0.638,
     "z": 1.516
    },
    {
     "el": "C",
     "x": 4.512,
     "y": -0.026,
     "z": 0.874
    },
    {
     "el": "C",
     "x": 4.242,
     "y": -0.916,
     "z": -0.165
    },
    {
     "el": "C",
     "x": 2.925,
     "y": -1.136,
     "z": -0.571
    },
    {
     "el": "C",
     "x": -0.508,
     "y": 0.417,
     "z": -0.385
    },
    {
     "el": "C",
     "x": -0.069,
     "y": 1.646,
     "z": -0.914
    },
    {
     "el": "C",
     "x": -0.881,
     "y": 2.771,
     "z": -0.832
    },
    {
     "el": "Cl",
     "x": -0.333,
     "y": 4.272,
     "z": -1.465
    },
    {
     "el": "C",
     "x": -2.128,
     "y": 2.688,
     "z": -0.227
    },
    {
     "el": "C",
     "x": -2.577,
     "y": 1.462,
     "z": 0.276
    },
    {
     "el": "C",
     "x": -1.792,
     "y": 0.296,
     "z": 0.184
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     2
    ],
    [
     2,
     4,
     1
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     2
    ],
    [
     6,
     7,
     1
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     2
    ],
    [
     9,
     10,
     2
    ],
    [
     10,
     11,
     2
    ],
    [
     11,
     12,
     2
    ],
    [
     6,
     13,
     1
    ],
    [
     13,
     14,
     2
    ],
    [
     14,
     15,
     2
    ],
    [
     15,
     16,
     1
    ],
    [
     15,
     17,
     2
    ],
    [
     17,
     18,
     2
    ],
    [
     18,
     19,
     2
    ],
    [
     19,
     1,
     1
    ],
    [
     12,
     7,
     2
    ],
    [
     19,
     13,
     2
    ]
   ]
  },
  "DCOPUUMXTXDBNB-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "O",
     "x": -2.093,
     "y": -1.525,
     "z": -1.212
    },
    {
     "el": "C",
     "x": -1.849,
     "y": -1.692,
     "z": -0.028
    },
    {
     "el": "O",
     "x": -1.748,
     "y": -2.946,
     "z": 0.465
    },
    {
     "el": "C",
     "x": -1.625,
     "y": -0.649,
     "z": 1.038
    },
    {
     "el": "C",
     "x": -1.646,
     "y": 0.774,
     "z": 0.525
    },
    {
     "el": "C",
     "x": -2.652,
     "y": 1.64,
     "z": 0.996
    },
    {
     "el": "C",
     "x": -2.752,
     "y": 2.95,
     "z": 0.526
    },
    {
     "el": "C",
     "x": -1.857,
     "y": 3.413,
     "z": -0.43
    },
    {
     "el": "C",
     "x": -0.853,
     "y": 2.569,
     "z": -0.903
    },
    {
     "el": "C",
     "x": -0.709,
     "y": 1.263,
     "z": -0.409
    },
    {
     "el": "N",
     "x": 0.296,
     "y": 0.459,
     "z": -1.002
    },
    {
     "el": "C",
     "x": 1.351,
     "y": -0.248,
     "z": -0.352
    },
    {
     "el": "C",
     "x": 2.044,
     "y": 0.222,
     "z": 0.784
    },
    {
     "el": "Cl",
     "x": 1.704,
     "y": 1.734,
     "z": 1.556
    },
    {
     "el": "C",
     "x": 3.098,
     "y": -0.519,
     "z": 1.345
    },
    {
     "el": "C",
     "x": 3.507,
     "y": -1.721,
     "z": 0.775
    },
    {
     "el": "C",
     "x": 2.873,
     "y": -2.184,
     "z": -0.372
    },
    {
     "el": "C",
     "x": 1.821,
     "y": -1.451,
     "z": -0.932
    },
    {
     "el": "Cl",
     "x": 1.091,
     "y": -2.088,
     "z": -2.37
    }
   ],
   "bonds": [
    [
     0,
     1,
     2
    ],
    [
     1,
     2,
     1
    ],
    [
     1,
     3,
     1
    ],
    [
     3,
     4,
     1
    ],
    [
     4,
     5,
     2
    ],
    [
     5,
     6,
     2
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     2
    ],
    [
     9,
     10,
     1
    ],
    [
     10,
     11,
     1
    ],
    [
     11,
     12,
     2
    ],
    [
     12,
     13,
     1
    ],
    [
     12,
     14,
     2
    ],
    [
     14,
     15,
     2
    ],
    [
     15,
     16,
     2
    ],
    [
     16,
     17,
     2
    ],
    [
     17,
     18,
     1
    ],
    [
     9,
     4,
     2
    ],
    [
     17,
     11,
     2
    ]
   ]
  },
  "AHZBEVXBKNYXPU-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": -2.818,
     "y": -0.903,
     "z": 1.869
    },
    {
     "el": "N",
     "x": -3.151,
     "y": 0.387,
     "z": 1.284
    },
    {
     "el": "C",
     "x": -2.158,
     "y": 1.454,
     "z": 1.393
    },
    {
     "el": "C",
     "x": -1.454,
     "y": 1.763,
     "z": 0.067
    },
    {
     "el": "C",
     "x": -0.507,
     "y": 0.671,
     "z": -0.447
    },
    {
     "el": "C",
     "x": 0.729,
     "y": 0.476,
     "z": 0.438
    },
    {
     "el": "C",
     "x": 1.693,
     "y": -0.593,
     "z": -0.089
    },
    {
     "el": "C",
     "x": 2.406,
     "y": -0.187,
     "z": -1.382
    },
    {
     "el": "N",
     "x": 3.383,
     "y": -1.191,
     "z": -1.808
    },
    {
     "el": "C",
     "x": 2.881,
     "y": -2.332,
     "z": -2.559
    },
    {
     "el": "C",
     "x": 4.689,
     "y": -1.22,
     "z": -1.346
    },
    {
     "el": "O",
     "x": 5.493,
     "y": -2.113,
     "z": -1.597
    },
    {
     "el": "O",
     "x": 5.017,
     "y": -0.109,
     "z": -0.562
    },
    {
     "el": "C",
     "x": 6.325,
     "y": -0.033,
     "z": -0.053
    },
    {
     "el": "C",
     "x": 6.464,
     "y": 0.379,
     "z": 1.265
    },
    {
     "el": "C",
     "x": 7.74,
     "y": 0.475,
     "z": 1.808
    },
    {
     "el": "C",
     "x": 8.847,
     "y": 0.166,
     "z": 1.021
    },
    {
     "el": "N",
     "x": 8.691,
     "y": -0.208,
     "z": -0.27
    },
    {
     "el": "C",
     "x": 9.866,
     "y": -0.549,
     "z": -1.089
    },
    {
     "el": "C",
     "x": 7.457,
     "y": -0.304,
     "z": -0.82
    },
    {
     "el": "C",
     "x": -4.431,
     "y": 0.712,
     "z": 0.858
    },
    {
     "el": "O",
     "x": -4.756,
     "y": 1.817,
     "z": 0.434
    },
    {
     "el": "O",
     "x": -5.332,
     "y": -0.351,
     "z": 0.966
    },
    {
     "el": "C",
     "x": -6.687,
     "y": -0.131,
     "z": 0.66
    },
    {
     "el": "C",
     "x": -7.618,
     "y": -0.75,
     "z": 1.483
    },
    {
     "el": "C",
     "x": -8.972,
     "y": -0.575,
     "z": 1.221
    },
    {
     "el": "C",
     "x": -9.366,
     "y": 0.209,
     "z": 0.14
    },
    {
     "el": "N",
     "x": -8.442,
     "y": 0.793,
     "z": -0.658
    },
    {
     "el": "C",
     "x": -8.87,
     "y": 1.621,
     "z": -1.798
    },
    {
     "el": "C",
     "x": -7.118,
     "y": 0.623,
     "z": -0.43
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     1
    ],
    [
     3,
     4,
     1
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     1
    ],
    [
     6,
     7,
     1
    ],
    [
     7,
     8,
     1
    ],
    [
     8,
     9,
     1
    ],
    [
     8,
     10,
     1
    ],
    [
     10,
     11,
     2
    ],
    [
     10,
     12,
     1
    ],
    [
     12,
     13,
     1
    ],
    [
     13,
     14,
     2
    ],
    [
     14,
     15,
     2
    ],
    [
     15,
     16,
     2
    ],
    [
     16,
     17,
     2
    ],
    [
     17,
     18,
     1
    ],
    [
     17,
     19,
     2
    ],
    [
     1,
     20,
     1
    ],
    [
     20,
     21,
     2
    ],
    [
     20,
     22,
     1
    ],
    [
     22,
     23,
     1
    ],
    [
     23,
     24,
     2
    ],
    [
     24,
     25,
     2
    ],
    [
     25,
     26,
     2
    ],
    [
     26,
     27,
     2
    ],
    [
     27,
     28,
     1
    ],
    [
     27,
     29,
     2
    ],
    [
     19,
     13,
     2
    ],
    [
     29,
     23,
     2
    ]
   ]
  },
  "AOJJSUZBOXZQNB-TZSSRYMLSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 4.13,
     "y": -3.41,
     "z": -4.615
    },
    {
     "el": "O",
     "x": 3.544,
     "y": -2.596,
     "z": -3.608
    },
    {
     "el": "C",
     "x": 4.352,
     "y": -1.786,
     "z": -2.859
    },
    {
     "el": "C",
     "x": 5.744,
     "y": -1.729,
     "z": -3.028
    },
    {
     "el": "C",
     "x": 6.526,
     "y": -0.89,
     "z": -2.235
    },
    {
     "el": "C",
     "x": 5.925,
     "y": -0.1,
     "z": -1.263
    },
    {
     "el": "C",
     "x": 4.537,
     "y": -0.146,
     "z": -1.082
    },
    {
     "el": "C",
     "x": 3.741,
     "y": -0.981,
     "z": -1.872
    },
    {
     "el": "C",
     "x": 2.27,
     "y": -0.984,
     "z": -1.642
    },
    {
     "el": "O",
     "x": 1.499,
     "y": -1.656,
     "z": -2.321
    },
    {
     "el": "C",
     "x": 1.678,
     "y": -0.156,
     "z": -0.565
    },
    {
     "el": "C",
     "x": 0.292,
     "y": -0.188,
     "z": -0.312
    },
    {
     "el": "O",
     "x": -0.558,
     "y": -0.947,
     "z": -1.081
    },
    {
     "el": "C",
     "x": -0.291,
     "y": 0.576,
     "z": 0.72
    },
    {
     "el": "C",
     "x": 0.531,
     "y": 1.451,
     "z": 1.456
    },
    {
     "el": "C",
     "x": 1.913,
     "y": 1.475,
     "z": 1.204
    },
    {
     "el": "O",
     "x": 2.667,
     "y": 2.328,
     "z": 1.971
    },
    {
     "el": "C",
     "x": 2.487,
     "y": 0.669,
     "z": 0.206
    },
    {
     "el": "C",
     "x": 3.939,
     "y": 0.706,
     "z": -0.04
    },
    {
     "el": "O",
     "x": 4.644,
     "y": 1.452,
     "z": 0.635
    },
    {
     "el": "C",
     "x": -0.057,
     "y": 2.339,
     "z": 2.529
    },
    {
     "el": "C",
     "x": -1.529,
     "y": 2.673,
     "z": 2.272
    },
    {
     "el": "O",
     "x": -2.034,
     "y": 3.383,
     "z": 3.412
    },
    {
     "el": "C",
     "x": -1.728,
     "y": 3.592,
     "z": 1.05
    },
    {
     "el": "O",
     "x": -2.587,
     "y": 3.369,
     "z": 0.189
    },
    {
     "el": "C",
     "x": -0.853,
     "y": 4.838,
     "z": 0.943
    },
    {
     "el": "O",
     "x": -1.329,
     "y": 5.72,
     "z": -0.068
    },
    {
     "el": "C",
     "x": -2.296,
     "y": 1.36,
     "z": 2.139
    },
    {
     "el": "C",
     "x": -1.787,
     "y": 0.472,
     "z": 0.994
    },
    {
     "el": "O",
     "x": -2.066,
     "y": -0.882,
     "z": 1.377
    },
    {
     "el": "C",
     "x": -3.2,
     "y": -1.427,
     "z": 0.705
    },
    {
     "el": "C",
     "x": -3.209,
     "y": -2.927,
     "z": 0.988
    },
    {
     "el": "C",
     "x": -4.474,
     "y": -3.623,
     "z": 0.477
    },
    {
     "el": "N",
     "x": -4.269,
     "y": -4.189,
     "z": -0.868
    },
    {
     "el": "C",
     "x": -5.703,
     "y": -2.682,
     "z": 0.525
    },
    {
     "el": "O",
     "x": -5.915,
     "y": -2.092,
     "z": -0.774
    },
    {
     "el": "C",
     "x": -5.464,
     "y": -1.581,
     "z": 1.568
    },
    {
     "el": "C",
     "x": -6.684,
     "y": -0.684,
     "z": 1.745
    },
    {
     "el": "O",
     "x": -4.386,
     "y": -0.744,
     "z": 1.131
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     2
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     2
    ],
    [
     5,
     6,
     2
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     1
    ],
    [
     8,
     9,
     2
    ],
    [
     8,
     10,
     1
    ],
    [
     10,
     11,
     2
    ],
    [
     11,
     12,
     1
    ],
    [
     11,
     13,
     2
    ],
    [
     13,
     14,
     2
    ],
    [
     14,
     15,
     2
    ],
    [
     15,
     16,
     1
    ],
    [
     15,
     17,
     2
    ],
    [
     17,
     18,
     1
    ],
    [
     18,
     19,
     2
    ],
    [
     14,
     20,
     1
    ],
    [
     20,
     21,
     1
    ],
    [
     21,
     22,
     1
    ],
    [
     21,
     23,
     1
    ],
    [
     23,
     24,
     2
    ],
    [
     23,
     25,
     1
    ],
    [
     25,
     26,
     1
    ],
    [
     21,
     27,
     1
    ],
    [
     27,
     28,
     1
    ],
    [
     28,
     29,
     1
    ],
    [
     29,
     30,
     1
    ],
    [
     30,
     31,
     1
    ],
    [
     31,
     32,
     1
    ],
    [
     32,
     33,
     1
    ],
    [
     32,
     34,
     1
    ],
    [
     34,
     35,
     1
    ],
    [
     34,
     36,
     1
    ],
    [
     36,
     37,
     1
    ],
    [
     36,
     38,
     1
    ],
    [
     7,
     2,
     2
    ],
    [
     17,
     10,
     2
    ],
    [
     38,
     30,
     1
    ],
    [
     18,
     6,
     1
    ],
    [
     28,
     13,
     1
    ]
   ]
  },
  "CYQFCXCEBYINGO-IAGOWNOFSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 6.66,
     "y": 0.631,
     "z": 2.278
    },
    {
     "el": "C",
     "x": 6.624,
     "y": -0.712,
     "z": 1.565
    },
    {
     "el": "C",
     "x": 5.889,
     "y": -0.671,
     "z": 0.223
    },
    {
     "el": "C",
     "x": 4.394,
     "y": -0.376,
     "z": 0.36
    },
    {
     "el": "C",
     "x": 3.689,
     "y": -0.453,
     "z": -0.998
    },
    {
     "el": "C",
     "x": 2.216,
     "y": -0.159,
     "z": -0.876
    },
    {
     "el": "C",
     "x": 1.733,
     "y": 1.145,
     "z": -1.0
    },
    {
     "el": "C",
     "x": 0.365,
     "y": 1.407,
     "z": -0.859
    },
    {
     "el": "O",
     "x": -0.078,
     "y": 2.684,
     "z": -1.078
    },
    {
     "el": "C",
     "x": -0.556,
     "y": 0.394,
     "z": -0.545
    },
    {
     "el": "C",
     "x": -0.064,
     "y": -0.919,
     "z": -0.507
    },
    {
     "el": "C",
     "x": 1.304,
     "y": -1.188,
     "z": -0.635
    },
    {
     "el": "O",
     "x": -0.842,
     "y": -2.038,
     "z": -0.37
    },
    {
     "el": "C",
     "x": -2.263,
     "y": -1.878,
     "z": -0.56
    },
    {
     "el": "C",
     "x": -2.874,
     "y": -3.149,
     "z": 0.057
    },
    {
     "el": "C",
     "x": -2.579,
     "y": -1.884,
     "z": -2.064
    },
    {
     "el": "C",
     "x": -2.735,
     "y": -0.622,
     "z": 0.197
    },
    {
     "el": "C",
     "x": -4.252,
     "y": -0.386,
     "z": 0.228
    },
    {
     "el": "C",
     "x": -4.598,
     "y": 0.756,
     "z": 1.193
    },
    {
     "el": "C",
     "x": -3.594,
     "y": 1.881,
     "z": 1.203
    },
    {
     "el": "C",
     "x": -3.951,
     "y": 3.069,
     "z": 2.049
    },
    {
     "el": "C",
     "x": -2.443,
     "y": 1.824,
     "z": 0.504
    },
    {
     "el": "C",
     "x": -2.043,
     "y": 0.644,
     "z": -0.367
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     1
    ],
    [
     3,
     4,
     1
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     2
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     1
    ],
    [
     7,
     9,
     2
    ],
    [
     9,
     10,
     2
    ],
    [
     10,
     11,
     2
    ],
    [
     10,
     12,
     1
    ],
    [
     12,
     13,
     1
    ],
    [
     13,
     14,
     1
    ],
    [
     13,
     15,
     1
    ],
    [
     13,
     16,
     1
    ],
    [
     16,
     17,
     1
    ],
    [
     17,
     18,
     1
    ],
    [
     18,
     19,
     1
    ],
    [
     19,
     20,
     1
    ],
    [
     19,
     21,
     2
    ],
    [
     21,
     22,
     1
    ],
    [
     11,
     5,
     2
    ],
    [
     22,
     16,
     1
    ],
    [
     22,
     9,
     1
    ]
   ]
  },
  "PWVXXGRKLHYWKM-LJQANCHMSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": -6.946,
     "y": 1.41,
     "z": -0.397
    },
    {
     "el": "N",
     "x": -5.856,
     "y": 1.19,
     "z": 0.547
    },
    {
     "el": "C",
     "x": -6.366,
     "y": 0.788,
     "z": 1.862
    },
    {
     "el": "C",
     "x": -5.158,
     "y": 0.182,
     "z": 2.559
    },
    {
     "el": "C",
     "x": -4.173,
     "y": -0.145,
     "z": 1.444
    },
    {
     "el": "C",
     "x": -4.943,
     "y": 0.101,
     "z": 0.143
    },
    {
     "el": "C",
     "x": -4.018,
     "y": 0.459,
     "z": -1.034
    },
    {
     "el": "C",
     "x": -3.126,
     "y": -0.676,
     "z": -1.445
    },
    {
     "el": "C",
     "x": -3.49,
     "y": -1.757,
     "z": -2.226
    },
    {
     "el": "N",
     "x": -2.397,
     "y": -2.568,
     "z": -2.374
    },
    {
     "el": "C",
     "x": -1.319,
     "y": -2.041,
     "z": -1.704
    },
    {
     "el": "C",
     "x": -0.012,
     "y": -2.523,
     "z": -1.582
    },
    {
     "el": "C",
     "x": 0.895,
     "y": -1.765,
     "z": -0.835
    },
    {
     "el": "C",
     "x": 0.516,
     "y": -0.563,
     "z": -0.228
    },
    {
     "el": "C",
     "x": 1.515,
     "y": 0.254,
     "z": 0.556
    },
    {
     "el": "C",
     "x": 2.163,
     "y": 1.35,
     "z": -0.28
    },
    {
     "el": "S",
     "x": 3.792,
     "y": 0.941,
     "z": -0.875
    },
    {
     "el": "O",
     "x": 4.292,
     "y": 2.081,
     "z": -1.622
    },
    {
     "el": "O",
     "x": 3.77,
     "y": -0.377,
     "z": -1.48
    },
    {
     "el": "C",
     "x": 4.782,
     "y": 0.838,
     "z": 0.601
    },
    {
     "el": "C",
     "x": 5.183,
     "y": 2.017,
     "z": 1.236
    },
    {
     "el": "C",
     "x": 5.962,
     "y": 1.943,
     "z": 2.39
    },
    {
     "el": "C",
     "x": 6.345,
     "y": 0.699,
     "z": 2.896
    },
    {
     "el": "C",
     "x": 5.958,
     "y": -0.475,
     "z": 2.245
    },
    {
     "el": "C",
     "x": 5.18,
     "y": -0.409,
     "z": 1.09
    },
    {
     "el": "C",
     "x": -0.806,
     "y": -0.102,
     "z": -0.372
    },
    {
     "el": "C",
     "x": -1.742,
     "y": -0.85,
     "z": -1.117
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     1
    ],
    [
     3,
     4,
     1
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     1
    ],
    [
     6,
     7,
     1
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     2
    ],
    [
     9,
     10,
     2
    ],
    [
     10,
     11,
     2
    ],
    [
     11,
     12,
     2
    ],
    [
     12,
     13,
     2
    ],
    [
     13,
     14,
     1
    ],
    [
     14,
     15,
     1
    ],
    [
     15,
     16,
     1
    ],
    [
     16,
     17,
     2
    ],
    [
     16,
     18,
     2
    ],
    [
     16,
     19,
     1
    ],
    [
     19,
     20,
     2
    ],
    [
     20,
     21,
     2
    ],
    [
     21,
     22,
     2
    ],
    [
     22,
     23,
     2
    ],
    [
     23,
     24,
     2
    ],
    [
     13,
     25,
     2
    ],
    [
     25,
     26,
     2
    ],
    [
     5,
     1,
     1
    ],
    [
     26,
     7,
     2
    ],
    [
     26,
     10,
     2
    ],
    [
     24,
     19,
     2
    ]
   ]
  },
  "ZJKNESGOIKRXQY-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 5.787,
     "y": 1.06,
     "z": 0.454
    },
    {
     "el": "S",
     "x": 4.55,
     "y": 1.219,
     "z": 1.77
    },
    {
     "el": "C",
     "x": 3.07,
     "y": 0.835,
     "z": 0.854
    },
    {
     "el": "C",
     "x": 2.25,
     "y": -0.209,
     "z": 1.298
    },
    {
     "el": "C",
     "x": 1.074,
     "y": -0.529,
     "z": 0.614
    },
    {
     "el": "C",
     "x": 0.699,
     "y": 0.214,
     "z": -0.51
    },
    {
     "el": "C",
     "x": -0.528,
     "y": -0.099,
     "z": -1.274
    },
    {
     "el": "O",
     "x": -0.497,
     "y": -0.092,
     "z": -2.502
    },
    {
     "el": "C",
     "x": -1.776,
     "y": -0.453,
     "z": -0.553
    },
    {
     "el": "N",
     "x": -2.688,
     "y": -1.294,
     "z": -1.156
    },
    {
     "el": "C",
     "x": -3.793,
     "y": -1.465,
     "z": -0.326
    },
    {
     "el": "O",
     "x": -4.792,
     "y": -2.125,
     "z": -0.533
    },
    {
     "el": "N",
     "x": -3.5,
     "y": -0.695,
     "z": 0.804
    },
    {
     "el": "C",
     "x": -2.279,
     "y": -0.071,
     "z": 0.638
    },
    {
     "el": "C",
     "x": -1.797,
     "y": 0.886,
     "z": 1.666
    },
    {
     "el": "C",
     "x": 1.521,
     "y": 1.251,
     "z": -0.966
    },
    {
     "el": "C",
     "x": 2.696,
     "y": 1.567,
     "z": -0.278
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     2
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     2
    ],
    [
     5,
     6,
     1
    ],
    [
     6,
     7,
     2
    ],
    [
     6,
     8,
     1
    ],
    [
     8,
     9,
     2
    ],
    [
     9,
     10,
     2
    ],
    [
     10,
     11,
     2
    ],
    [
     10,
     12,
     2
    ],
    [
     12,
     13,
     2
    ],
    [
     13,
     14,
     1
    ],
    [
     5,
     15,
     2
    ],
    [
     15,
     16,
     2
    ],
    [
     16,
     2,
     2
    ],
    [
     13,
     8,
     2
    ]
   ]
  },
  "AOJJSUZBOXZQNB-VTZDEGQISA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 3.596,
     "y": -3.581,
     "z": -3.776
    },
    {
     "el": "O",
     "x": 3.601,
     "y": -2.19,
     "z": -4.103
    },
    {
     "el": "C",
     "x": 4.281,
     "y": -1.473,
     "z": -3.155
    },
    {
     "el": "C",
     "x": 5.667,
     "y": -1.362,
     "z": -3.316
    },
    {
     "el": "C",
     "x": 6.415,
     "y": -0.596,
     "z": -2.427
    },
    {
     "el": "C",
     "x": 5.774,
     "y": 0.078,
     "z": -1.39
    },
    {
     "el": "C",
     "x": 4.381,
     "y": -0.014,
     "z": -1.243
    },
    {
     "el": "C",
     "x": 3.621,
     "y": -0.789,
     "z": -2.121
    },
    {
     "el": "C",
     "x": 2.154,
     "y": -0.871,
     "z": -1.925
    },
    {
     "el": "O",
     "x": 1.445,
     "y": -1.601,
     "z": -2.611
    },
    {
     "el": "C",
     "x": 1.5,
     "y": -0.076,
     "z": -0.86
    },
    {
     "el": "C",
     "x": 0.102,
     "y": -0.105,
     "z": -0.698
    },
    {
     "el": "O",
     "x": -0.703,
     "y": -0.827,
     "z": -1.548
    },
    {
     "el": "C",
     "x": -0.539,
     "y": 0.621,
     "z": 0.327
    },
    {
     "el": "C",
     "x": 0.241,
     "y": 1.451,
     "z": 1.155
    },
    {
     "el": "C",
     "x": 1.636,
     "y": 1.468,
     "z": 0.995
    },
    {
     "el": "O",
     "x": 2.347,
     "y": 2.272,
     "z": 1.851
    },
    {
     "el": "C",
     "x": 2.267,
     "y": 0.705,
     "z": -0.002
    },
    {
     "el": "C",
     "x": 3.733,
     "y": 0.737,
     "z": -0.153
    },
    {
     "el": "O",
     "x": 4.406,
     "y": 1.4,
     "z": 0.632
    },
    {
     "el": "C",
     "x": -0.408,
     "y": 2.292,
     "z": 2.23
    },
    {
     "el": "C",
     "x": -1.86,
     "y": 2.654,
     "z": 1.898
    },
    {
     "el": "O",
     "x": -2.431,
     "y": 3.306,
     "z": 3.041
    },
    {
     "el": "C",
     "x": -1.968,
     "y": 3.64,
     "z": 0.717
    },
    {
     "el": "O",
     "x": -2.736,
     "y": 3.448,
     "z": -0.233
    },
    {
     "el": "C",
     "x": -1.115,
     "y": 4.904,
     "z": 0.761
    },
    {
     "el": "O",
     "x": -1.518,
     "y": 5.835,
     "z": -0.237
    },
    {
     "el": "C",
     "x": -2.627,
     "y": 1.358,
     "z": 1.645
    },
    {
     "el": "C",
     "x": -2.05,
     "y": 0.525,
     "z": 0.492
    },
    {
     "el": "O",
     "x": -2.353,
     "y": -0.857,
     "z": 0.75
    },
    {
     "el": "C",
     "x": -3.599,
     "y": -1.269,
     "z": 0.187
    },
    {
     "el": "C",
     "x": -3.591,
     "y": -2.776,
     "z": -0.045
    },
    {
     "el": "C",
     "x": -3.319,
     "y": -3.536,
     "z": 1.257
    },
    {
     "el": "N",
     "x": -3.844,
     "y": -4.907,
     "z": 1.142
    },
    {
     "el": "C",
     "x": -3.846,
     "y": -2.769,
     "z": 2.494
    },
    {
     "el": "O",
     "x": -2.742,
     "y": -2.096,
     "z": 3.127
    },
    {
     "el": "C",
     "x": -4.941,
     "y": -1.734,
     "z": 2.163
    },
    {
     "el": "C",
     "x": -6.304,
     "y": -2.384,
     "z": 1.939
    },
    {
     "el": "O",
     "x": -4.673,
     "y": -0.884,
     "z": 1.038
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     2
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     2
    ],
    [
     5,
     6,
     2
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     1
    ],
    [
     8,
     9,
     2
    ],
    [
     8,
     10,
     1
    ],
    [
     10,
     11,
     2
    ],
    [
     11,
     12,
     1
    ],
    [
     11,
     13,
     2
    ],
    [
     13,
     14,
     2
    ],
    [
     14,
     15,
     2
    ],
    [
     15,
     16,
     1
    ],
    [
     15,
     17,
     2
    ],
    [
     17,
     18,
     1
    ],
    [
     18,
     19,
     2
    ],
    [
     14,
     20,
     1
    ],
    [
     20,
     21,
     1
    ],
    [
     21,
     22,
     1
    ],
    [
     21,
     23,
     1
    ],
    [
     23,
     24,
     2
    ],
    [
     23,
     25,
     1
    ],
    [
     25,
     26,
     1
    ],
    [
     21,
     27,
     1
    ],
    [
     27,
     28,
     1
    ],
    [
     28,
     29,
     1
    ],
    [
     29,
     30,
     1
    ],
    [
     30,
     31,
     1
    ],
    [
     31,
     32,
     1
    ],
    [
     32,
     33,
     1
    ],
    [
     32,
     34,
     1
    ],
    [
     34,
     35,
     1
    ],
    [
     34,
     36,
     1
    ],
    [
     36,
     37,
     1
    ],
    [
     36,
     38,
     1
    ],
    [
     7,
     2,
     2
    ],
    [
     17,
     10,
     2
    ],
    [
     38,
     30,
     1
    ],
    [
     18,
     6,
     1
    ],
    [
     28,
     13,
     1
    ]
   ]
  },
  "VOXZDWNPVJITMN-ZBRFXRBCSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": -2.566,
     "y": -1.558,
     "z": -0.828
    },
    {
     "el": "C",
     "x": -2.525,
     "y": -0.032,
     "z": -0.526
    },
    {
     "el": "C",
     "x": -1.731,
     "y": 0.633,
     "z": -1.673
    },
    {
     "el": "C",
     "x": -0.56,
     "y": 1.511,
     "z": -1.21
    },
    {
     "el": "C",
     "x": 0.306,
     "y": 0.964,
     "z": -0.037
    },
    {
     "el": "C",
     "x": 1.692,
     "y": 0.392,
     "z": -0.282
    },
    {
     "el": "C",
     "x": 2.378,
     "y": 0.539,
     "z": -1.496
    },
    {
     "el": "C",
     "x": 3.678,
     "y": 0.051,
     "z": -1.646
    },
    {
     "el": "C",
     "x": 4.308,
     "y": -0.578,
     "z": -0.583
    },
    {
     "el": "O",
     "x": 5.578,
     "y": -1.036,
     "z": -0.776
    },
    {
     "el": "C",
     "x": 3.657,
     "y": -0.736,
     "z": 0.634
    },
    {
     "el": "C",
     "x": 2.348,
     "y": -0.253,
     "z": 0.799
    },
    {
     "el": "C",
     "x": 1.663,
     "y": -0.5,
     "z": 2.134
    },
    {
     "el": "C",
     "x": 0.219,
     "y": 0.014,
     "z": 2.257
    },
    {
     "el": "C",
     "x": -0.458,
     "y": -0.023,
     "z": 0.89
    },
    {
     "el": "C",
     "x": -1.928,
     "y": 0.346,
     "z": 0.853
    },
    {
     "el": "C",
     "x": -2.927,
     "y": -0.227,
     "z": 1.846
    },
    {
     "el": "C",
     "x": -4.283,
     "y": 0.02,
     "z": 1.153
    },
    {
     "el": "C",
     "x": -3.958,
     "y": 0.485,
     "z": -0.287
    },
    {
     "el": "O",
     "x": -4.893,
     "y": -0.014,
     "z": -1.223
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     1
    ],
    [
     3,
     4,
     1
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     2
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     1
    ],
    [
     8,
     10,
     2
    ],
    [
     10,
     11,
     2
    ],
    [
     11,
     12,
     1
    ],
    [
     12,
     13,
     1
    ],
    [
     13,
     14,
     1
    ],
    [
     14,
     15,
     1
    ],
    [
     15,
     16,
     1
    ],
    [
     16,
     17,
     1
    ],
    [
     17,
     18,
     1
    ],
    [
     18,
     19,
     1
    ],
    [
     15,
     1,
     1
    ],
    [
     18,
     1,
     1
    ],
    [
     14,
     4,
     1
    ],
    [
     11,
     5,
     2
    ]
   ]
  },
  "ADFOJJHRTBFFOF-RBRWEJTLSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 4.18,
     "y": -1.087,
     "z": -1.588
    },
    {
     "el": "C",
     "x": 4.179,
     "y": -0.378,
     "z": -0.209
    },
    {
     "el": "C",
     "x": 3.467,
     "y": -1.269,
     "z": 0.816
    },
    {
     "el": "C",
     "x": 1.952,
     "y": -1.355,
     "z": 0.547
    },
    {
     "el": "C",
     "x": 1.267,
     "y": 0.03,
     "z": 0.4
    },
    {
     "el": "C",
     "x": -0.227,
     "y": -0.016,
     "z": 0.082
    },
    {
     "el": "C",
     "x": -1.042,
     "y": -1.051,
     "z": 0.577
    },
    {
     "el": "C",
     "x": -2.416,
     "y": -1.075,
     "z": 0.33
    },
    {
     "el": "C",
     "x": -2.993,
     "y": -0.04,
     "z": -0.394
    },
    {
     "el": "O",
     "x": -4.354,
     "y": -0.062,
     "z": -0.712
    },
    {
     "el": "C",
     "x": -5.22,
     "y": 0.132,
     "z": 0.359
    },
    {
     "el": "O",
     "x": -4.872,
     "y": 0.359,
     "z": 1.513
    },
    {
     "el": "N",
     "x": -6.554,
     "y": 0.054,
     "z": -0.025
    },
    {
     "el": "C",
     "x": -7.589,
     "y": 0.221,
     "z": 0.998
    },
    {
     "el": "C",
     "x": -7.846,
     "y": 1.691,
     "z": 1.321
    },
    {
     "el": "Cl",
     "x": -9.198,
     "y": 1.857,
     "z": 2.465
    },
    {
     "el": "C",
     "x": -6.965,
     "y": -0.141,
     "z": -1.419
    },
    {
     "el": "C",
     "x": -6.858,
     "y": -1.59,
     "z": -1.901
    },
    {
     "el": "Cl",
     "x": -8.058,
     "y": -2.642,
     "z": -1.111
    },
    {
     "el": "C",
     "x": -2.219,
     "y": 1.0,
     "z": -0.896
    },
    {
     "el": "C",
     "x": -0.837,
     "y": 1.034,
     "z": -0.644
    },
    {
     "el": "C",
     "x": -0.046,
     "y": 2.185,
     "z": -1.218
    },
    {
     "el": "C",
     "x": 1.366,
     "y": 2.31,
     "z": -0.655
    },
    {
     "el": "C",
     "x": 2.033,
     "y": 0.934,
     "z": -0.614
    },
    {
     "el": "C",
     "x": 3.501,
     "y": 1.006,
     "z": -0.194
    },
    {
     "el": "C",
     "x": 4.465,
     "y": 1.88,
     "z": -0.992
    },
    {
     "el": "C",
     "x": 5.855,
     "y": 1.324,
     "z": -0.633
    },
    {
     "el": "C",
     "x": 5.611,
     "y": 0.038,
     "z": 0.184
    },
    {
     "el": "O",
     "x": 6.563,
     "y": -0.958,
     "z": -0.121
    },
    {
     "el": "P",
     "x": 7.924,
     "y": -0.963,
     "z": 0.717
    },
    {
     "el": "O",
     "x": 8.733,
     "y": 0.285,
     "z": 0.714
    },
    {
     "el": "O",
     "x": 7.5,
     "y": -1.478,
     "z": 2.166
    },
    {
     "el": "O",
     "x": 8.696,
     "y": -2.233,
     "z": 0.137
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     1
    ],
    [
     3,
     4,
     1
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     2
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     1
    ],
    [
     9,
     10,
     1
    ],
    [
     10,
     11,
     2
    ],
    [
     10,
     12,
     1
    ],
    [
     12,
     13,
     1
    ],
    [
     13,
     14,
     1
    ],
    [
     14,
     15,
     1
    ],
    [
     12,
     16,
     1
    ],
    [
     16,
     17,
     1
    ],
    [
     17,
     18,
     1
    ],
    [
     8,
     19,
     2
    ],
    [
     19,
     20,
     2
    ],
    [
     20,
     21,
     1
    ],
    [
     21,
     22,
     1
    ],
    [
     22,
     23,
     1
    ],
    [
     23,
     24,
     1
    ],
    [
     24,
     25,
     1
    ],
    [
     25,
     26,
     1
    ],
    [
     26,
     27,
     1
    ],
    [
     27,
     28,
     1
    ],
    [
     28,
     29,
     1
    ],
    [
     29,
     30,
     2
    ],
    [
     29,
     31,
     1
    ],
    [
     29,
     32,
     1
    ],
    [
     24,
     1,
     1
    ],
    [
     27,
     1,
     1
    ],
    [
     23,
     4,
     1
    ],
    [
     20,
     5,
     2
    ]
   ]
  },
  "BFPYWIDHMRZLRN-SLHNCBLASA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 4.591,
     "y": 0.024,
     "z": -2.085
    },
    {
     "el": "C",
     "x": 4.182,
     "y": 0.203,
     "z": -0.969
    },
    {
     "el": "C",
     "x": 3.697,
     "y": 0.426,
     "z": 0.411
    },
    {
     "el": "O",
     "x": 4.492,
     "y": 1.45,
     "z": 0.991
    },
    {
     "el": "C",
     "x": 3.835,
     "y": -0.876,
     "z": 1.242
    },
    {
     "el": "C",
     "x": 2.438,
     "y": -1.529,
     "z": 1.282
    },
    {
     "el": "C",
     "x": 1.584,
     "y": -0.678,
     "z": 0.345
    },
    {
     "el": "C",
     "x": 0.062,
     "y": -0.704,
     "z": 0.511
    },
    {
     "el": "C",
     "x": -0.515,
     "y": -2.116,
     "z": 0.39
    },
    {
     "el": "C",
     "x": -2.006,
     "y": -2.096,
     "z": 0.714
    },
    {
     "el": "C",
     "x": -2.76,
     "y": -0.965,
     "z": 0.059
    },
    {
     "el": "C",
     "x": -4.165,
     "y": -1.017,
     "z": 0.08
    },
    {
     "el": "C",
     "x": -4.916,
     "y": 0.001,
     "z": -0.489
    },
    {
     "el": "O",
     "x": -6.274,
     "y": -0.105,
     "z": -0.442
    },
    {
     "el": "C",
     "x": -4.294,
     "y": 1.085,
     "z": -1.088
    },
    {
     "el": "C",
     "x": -2.898,
     "y": 1.151,
     "z": -1.107
    },
    {
     "el": "C",
     "x": -2.107,
     "y": 0.147,
     "z": -0.518
    },
    {
     "el": "C",
     "x": -0.582,
     "y": 0.201,
     "z": -0.582
    },
    {
     "el": "C",
     "x": 0.025,
     "y": 1.629,
     "z": -0.557
    },
    {
     "el": "C",
     "x": 1.567,
     "y": 1.639,
     "z": -0.586
    },
    {
     "el": "C",
     "x": 2.173,
     "y": 0.741,
     "z": 0.507
    },
    {
     "el": "C",
     "x": 1.87,
     "y": 1.391,
     "z": 1.891
    }
   ],
   "bonds": [
    [
     0,
     1,
     3
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     1
    ],
    [
     2,
     4,
     1
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     1
    ],
    [
     6,
     7,
     1
    ],
    [
     7,
     8,
     1
    ],
    [
     8,
     9,
     1
    ],
    [
     9,
     10,
     1
    ],
    [
     10,
     11,
     2
    ],
    [
     11,
     12,
     2
    ],
    [
     12,
     13,
     1
    ],
    [
     12,
     14,
     2
    ],
    [
     14,
     15,
     2
    ],
    [
     15,
     16,
     2
    ],
    [
     16,
     17,
     1
    ],
    [
     17,
     18,
     1
    ],
    [
     18,
     19,
     1
    ],
    [
     19,
     20,
     1
    ],
    [
     20,
     21,
     1
    ],
    [
     20,
     2,
     1
    ],
    [
     20,
     6,
     1
    ],
    [
     17,
     7,
     1
    ],
    [
     16,
     10,
     2
    ]
   ]
  },
  "UUMGNNQOCVDZDG-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 8.853,
     "y": 2.053,
     "z": 0.199
    },
    {
     "el": "O",
     "x": 8.37,
     "y": 0.744,
     "z": 0.466
    },
    {
     "el": "C",
     "x": 7.014,
     "y": 0.582,
     "z": 0.607
    },
    {
     "el": "C",
     "x": 6.079,
     "y": 1.617,
     "z": 0.503
    },
    {
     "el": "C",
     "x": 4.715,
     "y": 1.357,
     "z": 0.658
    },
    {
     "el": "C",
     "x": 4.261,
     "y": 0.06,
     "z": 0.915
    },
    {
     "el": "C",
     "x": 2.786,
     "y": -0.211,
     "z": 1.088
    },
    {
     "el": "C",
     "x": 2.152,
     "y": -1.195,
     "z": 0.08
    },
    {
     "el": "N",
     "x": 1.971,
     "y": -0.789,
     "z": -1.325
    },
    {
     "el": "C",
     "x": 3.221,
     "y": -0.834,
     "z": -2.086
    },
    {
     "el": "C",
     "x": 1.293,
     "y": 0.499,
     "z": -1.524
    },
    {
     "el": "C",
     "x": -0.142,
     "y": 0.547,
     "z": -0.987
    },
    {
     "el": "C",
     "x": -1.052,
     "y": -0.473,
     "z": -1.67
    },
    {
     "el": "N",
     "x": -2.419,
     "y": -0.379,
     "z": -1.189
    },
    {
     "el": "C",
     "x": -2.872,
     "y": -1.069,
     "z": 0.006
    },
    {
     "el": "C",
     "x": -4.265,
     "y": -0.557,
     "z": 0.162
    },
    {
     "el": "C",
     "x": -5.223,
     "y": -0.877,
     "z": 1.108
    },
    {
     "el": "C",
     "x": -6.471,
     "y": -0.235,
     "z": 1.038
    },
    {
     "el": "O",
     "x": -7.503,
     "y": -0.464,
     "z": 1.917
    },
    {
     "el": "C",
     "x": -7.304,
     "y": -1.435,
     "z": 2.935
    },
    {
     "el": "C",
     "x": -6.736,
     "y": 0.723,
     "z": 0.016
    },
    {
     "el": "O",
     "x": -7.987,
     "y": 1.292,
     "z": 0.043
    },
    {
     "el": "C",
     "x": -8.298,
     "y": 2.243,
     "z": -0.967
    },
    {
     "el": "C",
     "x": -5.755,
     "y": 1.034,
     "z": -0.931
    },
    {
     "el": "C",
     "x": -4.543,
     "y": 0.379,
     "z": -0.83
    },
    {
     "el": "C",
     "x": -3.353,
     "y": 0.517,
     "z": -1.678
    },
    {
     "el": "O",
     "x": -3.248,
     "y": 1.294,
     "z": -2.607
    },
    {
     "el": "C",
     "x": 5.201,
     "y": -0.976,
     "z": 1.033
    },
    {
     "el": "C",
     "x": 6.57,
     "y": -0.728,
     "z": 0.875
    },
    {
     "el": "O",
     "x": 7.548,
     "y": -1.688,
     "z": 0.967
    },
    {
     "el": "C",
     "x": 7.138,
     "y": -3.031,
     "z": 1.174
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     2
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     2
    ],
    [
     5,
     6,
     1
    ],
    [
     6,
     7,
     1
    ],
    [
     7,
     8,
     1
    ],
    [
     8,
     9,
     1
    ],
    [
     8,
     10,
     1
    ],
    [
     10,
     11,
     1
    ],
    [
     11,
     12,
     1
    ],
    [
     12,
     13,
     1
    ],
    [
     13,
     14,
     1
    ],
    [
     14,
     15,
     1
    ],
    [
     15,
     16,
     2
    ],
    [
     16,
     17,
     2
    ],
    [
     17,
     18,
     1
    ],
    [
     18,
     19,
     1
    ],
    [
     17,
     20,
     2
    ],
    [
     20,
     21,
     1
    ],
    [
     21,
     22,
     1
    ],
    [
     20,
     23,
     2
    ],
    [
     23,
     24,
     2
    ],
    [
     24,
     25,
     1
    ],
    [
     25,
     26,
     2
    ],
    [
     5,
     27,
     2
    ],
    [
     27,
     28,
     2
    ],
    [
     28,
     29,
     1
    ],
    [
     29,
     30,
     1
    ],
    [
     28,
     2,
     2
    ],
    [
     25,
     13,
     1
    ],
    [
     24,
     15,
     2
    ]
   ]
  },
  "RZTAMFZIAATZDJ-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 4.128,
     "y": -0.749,
     "z": 1.373
    },
    {
     "el": "C",
     "x": 3.973,
     "y": -1.306,
     "z": -0.03
    },
    {
     "el": "O",
     "x": 2.652,
     "y": -1.055,
     "z": -0.53
    },
    {
     "el": "C",
     "x": 1.708,
     "y": -1.963,
     "z": -0.18
    },
    {
     "el": "O",
     "x": 1.883,
     "y": -2.95,
     "z": 0.518
    },
    {
     "el": "C",
     "x": 0.406,
     "y": -1.578,
     "z": -0.771
    },
    {
     "el": "C",
     "x": -0.423,
     "y": -2.506,
     "z": -1.303
    },
    {
     "el": "C",
     "x": -0.097,
     "y": -3.974,
     "z": -1.425
    },
    {
     "el": "N",
     "x": -1.654,
     "y": -2.118,
     "z": -1.81
    },
    {
     "el": "C",
     "x": -2.086,
     "y": -0.805,
     "z": -1.905
    },
    {
     "el": "C",
     "x": -3.385,
     "y": -0.591,
     "z": -2.639
    },
    {
     "el": "C",
     "x": -1.323,
     "y": 0.182,
     "z": -1.387
    },
    {
     "el": "C",
     "x": -1.695,
     "y": 1.605,
     "z": -1.486
    },
    {
     "el": "O",
     "x": -1.011,
     "y": 2.445,
     "z": -2.047
    },
    {
     "el": "O",
     "x": -2.855,
     "y": 1.822,
     "z": -0.817
    },
    {
     "el": "C",
     "x": -3.258,
     "y": 3.191,
     "z": -0.798
    },
    {
     "el": "C",
     "x": 0.012,
     "y": -0.099,
     "z": -0.704
    },
    {
     "el": "C",
     "x": -0.008,
     "y": 0.403,
     "z": 0.751
    },
    {
     "el": "C",
     "x": -0.859,
     "y": -0.243,
     "z": 1.676
    },
    {
     "el": "C",
     "x": -0.92,
     "y": 0.16,
     "z": 3.009
    },
    {
     "el": "C",
     "x": -0.136,
     "y": 1.221,
     "z": 3.447
    },
    {
     "el": "C",
     "x": 0.708,
     "y": 1.885,
     "z": 2.553
    },
    {
     "el": "Cl",
     "x": 1.645,
     "y": 3.195,
     "z": 3.188
    },
    {
     "el": "C",
     "x": 0.776,
     "y": 1.487,
     "z": 1.204
    },
    {
     "el": "Cl",
     "x": 1.822,
     "y": 2.341,
     "z": 0.113
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     1
    ],
    [
     3,
     4,
     2
    ],
    [
     3,
     5,
     1
    ],
    [
     5,
     6,
     2
    ],
    [
     6,
     7,
     1
    ],
    [
     6,
     8,
     1
    ],
    [
     8,
     9,
     1
    ],
    [
     9,
     10,
     1
    ],
    [
     9,
     11,
     2
    ],
    [
     11,
     12,
     1
    ],
    [
     12,
     13,
     2
    ],
    [
     12,
     14,
     1
    ],
    [
     14,
     15,
     1
    ],
    [
     11,
     16,
     1
    ],
    [
     16,
     17,
     1
    ],
    [
     17,
     18,
     2
    ],
    [
     18,
     19,
     2
    ],
    [
     19,
     20,
     2
    ],
    [
     20,
     21,
     2
    ],
    [
     21,
     22,
     1
    ],
    [
     21,
     23,
     2
    ],
    [
     23,
     24,
     1
    ],
    [
     16,
     5,
     1
    ],
    [
     23,
     17,
     2
    ]
   ]
  },
  "PPTYJKAXVCCBDU-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": -3.308,
     "y": -1.981,
     "z": 1.131
    },
    {
     "el": "N",
     "x": -2.273,
     "y": -1.648,
     "z": 0.161
    },
    {
     "el": "C",
     "x": -1.906,
     "y": -2.66,
     "z": -0.735
    },
    {
     "el": "O",
     "x": -2.372,
     "y": -3.801,
     "z": -0.669
    },
    {
     "el": "C",
     "x": -0.962,
     "y": -2.278,
     "z": -1.867
    },
    {
     "el": "N",
     "x": 0.369,
     "y": -2.032,
     "z": -1.321
    },
    {
     "el": "C",
     "x": 0.543,
     "y": -0.975,
     "z": -0.601
    },
    {
     "el": "C",
     "x": 1.897,
     "y": -0.781,
     "z": 0.005
    },
    {
     "el": "C",
     "x": 3.026,
     "y": -1.212,
     "z": -0.704
    },
    {
     "el": "C",
     "x": 4.303,
     "y": -1.048,
     "z": -0.159
    },
    {
     "el": "C",
     "x": 4.458,
     "y": -0.463,
     "z": 1.098
    },
    {
     "el": "C",
     "x": 3.336,
     "y": -0.05,
     "z": 1.816
    },
    {
     "el": "C",
     "x": 2.064,
     "y": -0.215,
     "z": 1.271
    },
    {
     "el": "F",
     "x": 1.009,
     "y": 0.173,
     "z": 2.002
    },
    {
     "el": "C",
     "x": -0.515,
     "y": 0.05,
     "z": -0.361
    },
    {
     "el": "C",
     "x": -0.144,
     "y": 1.4,
     "z": -0.52
    },
    {
     "el": "C",
     "x": -1.048,
     "y": 2.413,
     "z": -0.19
    },
    {
     "el": "N",
     "x": -0.654,
     "y": 3.82,
     "z": -0.336
    },
    {
     "el": "O",
     "x": 0.491,
     "y": 4.056,
     "z": -0.744
    },
    {
     "el": "O",
     "x": -1.491,
     "y": 4.685,
     "z": -0.045
    },
    {
     "el": "C",
     "x": -2.319,
     "y": 2.093,
     "z": 0.288
    },
    {
     "el": "C",
     "x": -2.691,
     "y": 0.75,
     "z": 0.414
    },
    {
     "el": "C",
     "x": -1.813,
     "y": -0.297,
     "z": 0.067
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     2
    ],
    [
     2,
     4,
     1
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     2
    ],
    [
     6,
     7,
     1
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     2
    ],
    [
     9,
     10,
     2
    ],
    [
     10,
     11,
     2
    ],
    [
     11,
     12,
     2
    ],
    [
     12,
     13,
     1
    ],
    [
     6,
     14,
     1
    ],
    [
     14,
     15,
     2
    ],
    [
     15,
     16,
     2
    ],
    [
     16,
     17,
     1
    ],
    [
     17,
     18,
     2
    ],
    [
     17,
     19,
     1
    ],
    [
     16,
     20,
     2
    ],
    [
     20,
     21,
     2
    ],
    [
     21,
     22,
     2
    ],
    [
     22,
     1,
     1
    ],
    [
     12,
     7,
     2
    ],
    [
     22,
     14,
     2
    ]
   ]
  },
  "XWLUWCNOOVRFPX-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "O",
     "x": 1.995,
     "y": -0.638,
     "z": 1.895
    },
    {
     "el": "C",
     "x": 1.151,
     "y": -0.216,
     "z": 1.117
    },
    {
     "el": "N",
     "x": -0.183,
     "y": -0.507,
     "z": 1.204
    },
    {
     "el": "C",
     "x": -0.953,
     "y": 0.011,
     "z": 0.085
    },
    {
     "el": "C",
     "x": -1.531,
     "y": -1.187,
     "z": -0.683
    },
    {
     "el": "C",
     "x": -2.574,
     "y": -1.943,
     "z": -0.106
    },
    {
     "el": "C",
     "x": -3.114,
     "y": -3.051,
     "z": -0.762
    },
    {
     "el": "C",
     "x": -2.621,
     "y": -3.431,
     "z": -2.006
    },
    {
     "el": "C",
     "x": -1.59,
     "y": -2.704,
     "z": -2.593
    },
    {
     "el": "C",
     "x": -1.048,
     "y": -1.594,
     "z": -1.939
    },
    {
     "el": "C",
     "x": -2.023,
     "y": 1.021,
     "z": 0.527
    },
    {
     "el": "C",
     "x": -2.855,
     "y": 1.621,
     "z": -0.439
    },
    {
     "el": "C",
     "x": -3.836,
     "y": 2.544,
     "z": -0.074
    },
    {
     "el": "C",
     "x": -4.004,
     "y": 2.89,
     "z": 1.264
    },
    {
     "el": "C",
     "x": -3.19,
     "y": 2.315,
     "z": 2.236
    },
    {
     "el": "C",
     "x": -2.207,
     "y": 1.39,
     "z": 1.872
    },
    {
     "el": "C",
     "x": 0.2,
     "y": 0.763,
     "z": -0.655
    },
    {
     "el": "O",
     "x": 0.096,
     "y": 1.412,
     "z": -1.691
    },
    {
     "el": "N",
     "x": 1.363,
     "y": 0.571,
     "z": 0.035
    },
    {
     "el": "C",
     "x": 2.65,
     "y": 1.085,
     "z": -0.345
    },
    {
     "el": "O",
     "x": 3.501,
     "y": -0.013,
     "z": -0.576
    },
    {
     "el": "P",
     "x": 4.906,
     "y": 0.011,
     "z": 0.18
    },
    {
     "el": "O",
     "x": 5.826,
     "y": 1.106,
     "z": -0.236
    },
    {
     "el": "O",
     "x": 4.533,
     "y": -0.005,
     "z": 1.728
    },
    {
     "el": "O",
     "x": 5.506,
     "y": -1.449,
     "z": -0.037
    }
   ],
   "bonds": [
    [
     0,
     1,
     2
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     1
    ],
    [
     3,
     4,
     1
    ],
    [
     4,
     5,
     2
    ],
    [
     5,
     6,
     2
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     2
    ],
    [
     3,
     10,
     1
    ],
    [
     10,
     11,
     2
    ],
    [
     11,
     12,
     2
    ],
    [
     12,
     13,
     2
    ],
    [
     13,
     14,
     2
    ],
    [
     14,
     15,
     2
    ],
    [
     3,
     16,
     1
    ],
    [
     16,
     17,
     2
    ],
    [
     16,
     18,
     1
    ],
    [
     18,
     19,
     1
    ],
    [
     19,
     20,
     1
    ],
    [
     20,
     21,
     1
    ],
    [
     21,
     22,
     2
    ],
    [
     21,
     23,
     1
    ],
    [
     21,
     24,
     1
    ],
    [
     18,
     1,
     1
    ],
    [
     9,
     4,
     2
    ],
    [
     15,
     10,
     2
    ]
   ]
  },
  "ZJJXGWJIGJFDTL-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 10.202,
     "y": -1.302,
     "z": 2.373
    },
    {
     "el": "C",
     "x": 8.847,
     "y": -1.237,
     "z": 1.74
    },
    {
     "el": "C",
     "x": 8.267,
     "y": -0.008,
     "z": 1.431
    },
    {
     "el": "N",
     "x": 7.045,
     "y": 0.113,
     "z": 0.858
    },
    {
     "el": "C",
     "x": 6.418,
     "y": -1.072,
     "z": 0.6
    },
    {
     "el": "C",
     "x": 5.07,
     "y": -1.007,
     "z": -0.03
    },
    {
     "el": "O",
     "x": 4.427,
     "y": -2.022,
     "z": -0.272
    },
    {
     "el": "N",
     "x": 4.626,
     "y": 0.271,
     "z": -0.3
    },
    {
     "el": "C",
     "x": 3.331,
     "y": 0.543,
     "z": -0.885
    },
    {
     "el": "C",
     "x": 2.201,
     "y": 0.445,
     "z": 0.143
    },
    {
     "el": "C",
     "x": 0.862,
     "y": 0.794,
     "z": -0.461
    },
    {
     "el": "C",
     "x": 0.136,
     "y": -0.173,
     "z": -1.17
    },
    {
     "el": "C",
     "x": -1.092,
     "y": 0.147,
     "z": -1.75
    },
    {
     "el": "C",
     "x": -1.605,
     "y": 1.438,
     "z": -1.609
    },
    {
     "el": "S",
     "x": -3.146,
     "y": 1.864,
     "z": -2.379
    },
    {
     "el": "O",
     "x": -3.122,
     "y": 3.293,
     "z": -2.627
    },
    {
     "el": "O",
     "x": -3.419,
     "y": 0.939,
     "z": -3.455
    },
    {
     "el": "N",
     "x": -4.264,
     "y": 1.659,
     "z": -1.168
    },
    {
     "el": "C",
     "x": -4.557,
     "y": 0.457,
     "z": -0.552
    },
    {
     "el": "O",
     "x": -3.992,
     "y": -0.593,
     "z": -0.807
    },
    {
     "el": "N",
     "x": -5.548,
     "y": 0.588,
     "z": 0.379
    },
    {
     "el": "C",
     "x": -6.118,
     "y": -0.572,
     "z": 1.056
    },
    {
     "el": "C",
     "x": -6.699,
     "y": -0.144,
     "z": 2.414
    },
    {
     "el": "C",
     "x": -7.817,
     "y": -1.072,
     "z": 2.87
    },
    {
     "el": "C",
     "x": -8.989,
     "y": -1.068,
     "z": 1.886
    },
    {
     "el": "C",
     "x": -8.57,
     "y": -0.802,
     "z": 0.439
    },
    {
     "el": "C",
     "x": -7.151,
     "y": -1.286,
     "z": 0.162
    },
    {
     "el": "C",
     "x": -0.884,
     "y": 2.418,
     "z": -0.921
    },
    {
     "el": "C",
     "x": 0.347,
     "y": 2.093,
     "z": -0.347
    },
    {
     "el": "C",
     "x": 6.985,
     "y": -2.299,
     "z": 0.903
    },
    {
     "el": "N",
     "x": 8.21,
     "y": -2.406,
     "z": 1.48
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     2
    ],
    [
     2,
     3,
     2
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     2
    ],
    [
     5,
     7,
     1
    ],
    [
     7,
     8,
     1
    ],
    [
     8,
     9,
     1
    ],
    [
     9,
     10,
     1
    ],
    [
     10,
     11,
     2
    ],
    [
     11,
     12,
     2
    ],
    [
     12,
     13,
     2
    ],
    [
     13,
     14,
     1
    ],
    [
     14,
     15,
     2
    ],
    [
     14,
     16,
     2
    ],
    [
     14,
     17,
     1
    ],
    [
     17,
     18,
     1
    ],
    [
     18,
     19,
     2
    ],
    [
     18,
     20,
     1
    ],
    [
     20,
     21,
     1
    ],
    [
     21,
     22,
     1
    ],
    [
     22,
     23,
     1
    ],
    [
     23,
     24,
     1
    ],
    [
     24,
     25,
     1
    ],
    [
     25,
     26,
     1
    ],
    [
     13,
     27,
     2
    ],
    [
     27,
     28,
     2
    ],
    [
     4,
     29,
     2
    ],
    [
     29,
     30,
     2
    ],
    [
     30,
     1,
     2
    ],
    [
     28,
     10,
     2
    ],
    [
     26,
     21,
     1
    ]
   ]
  },
  "LNEPOXFFQSENCJ-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "O",
     "x": 3.705,
     "y": -2.43,
     "z": 0.296
    },
    {
     "el": "C",
     "x": 3.723,
     "y": -1.265,
     "z": -0.101
    },
    {
     "el": "C",
     "x": 2.511,
     "y": -0.654,
     "z": -0.773
    },
    {
     "el": "C",
     "x": 1.488,
     "y": -0.219,
     "z": 0.273
    },
    {
     "el": "C",
     "x": 0.317,
     "y": 0.575,
     "z": -0.323
    },
    {
     "el": "N",
     "x": -0.363,
     "y": -0.094,
     "z": -1.438
    },
    {
     "el": "C",
     "x": -1.059,
     "y": -1.335,
     "z": -1.069
    },
    {
     "el": "C",
     "x": -2.327,
     "y": -1.119,
     "z": -0.238
    },
    {
     "el": "C",
     "x": -3.311,
     "y": -0.152,
     "z": -0.923
    },
    {
     "el": "O",
     "x": -3.794,
     "y": -0.779,
     "z": -2.124
    },
    {
     "el": "C",
     "x": -4.536,
     "y": 0.092,
     "z": -0.03
    },
    {
     "el": "C",
     "x": -5.387,
     "y": -0.99,
     "z": 0.279
    },
    {
     "el": "C",
     "x": -6.517,
     "y": -0.823,
     "z": 1.084
    },
    {
     "el": "C",
     "x": -6.818,
     "y": 0.433,
     "z": 1.595
    },
    {
     "el": "Cl",
     "x": -8.207,
     "y": 0.647,
     "z": 2.587
    },
    {
     "el": "C",
     "x": -6.0,
     "y": 1.52,
     "z": 1.303
    },
    {
     "el": "C",
     "x": -4.869,
     "y": 1.352,
     "z": 0.495
    },
    {
     "el": "C",
     "x": -2.56,
     "y": 1.122,
     "z": -1.357
    },
    {
     "el": "C",
     "x": -1.29,
     "y": 0.798,
     "z": -2.149
    },
    {
     "el": "C",
     "x": 4.956,
     "y": -0.446,
     "z": 0.103
    },
    {
     "el": "C",
     "x": 6.147,
     "y": -1.115,
     "z": 0.426
    },
    {
     "el": "C",
     "x": 7.328,
     "y": -0.399,
     "z": 0.632
    },
    {
     "el": "C",
     "x": 7.315,
     "y": 0.986,
     "z": 0.52
    },
    {
     "el": "F",
     "x": 8.445,
     "y": 1.676,
     "z": 0.718
    },
    {
     "el": "C",
     "x": 6.143,
     "y": 1.667,
     "z": 0.209
    },
    {
     "el": "C",
     "x": 4.959,
     "y": 0.953,
     "z": 0.002
    }
   ],
   "bonds": [
    [
     0,
     1,
     2
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     1
    ],
    [
     3,
     4,
     1
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     1
    ],
    [
     6,
     7,
     1
    ],
    [
     7,
     8,
     1
    ],
    [
     8,
     9,
     1
    ],
    [
     8,
     10,
     1
    ],
    [
     10,
     11,
     2
    ],
    [
     11,
     12,
     2
    ],
    [
     12,
     13,
     2
    ],
    [
     13,
     14,
     1
    ],
    [
     13,
     15,
     2
    ],
    [
     15,
     16,
     2
    ],
    [
     8,
     17,
     1
    ],
    [
     17,
     18,
     1
    ],
    [
     1,
     19,
     1
    ],
    [
     19,
     20,
     2
    ],
    [
     20,
     21,
     2
    ],
    [
     21,
     22,
     2
    ],
    [
     22,
     23,
     1
    ],
    [
     22,
     24,
     2
    ],
    [
     24,
     25,
     2
    ],
    [
     18,
     5,
     1
    ],
    [
     25,
     19,
     2
    ],
    [
     16,
     10,
     2
    ]
   ]
  },
  "UYXAWHWODHRRMR-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": -2.542,
     "y": -0.166,
     "z": 2.176
    },
    {
     "el": "N",
     "x": -1.79,
     "y": 0.086,
     "z": 0.961
    },
    {
     "el": "C",
     "x": -2.025,
     "y": 1.279,
     "z": 0.31
    },
    {
     "el": "O",
     "x": -2.803,
     "y": 2.14,
     "z": 0.72
    },
    {
     "el": "N",
     "x": -1.422,
     "y": 1.456,
     "z": -0.897
    },
    {
     "el": "C",
     "x": -0.795,
     "y": 0.478,
     "z": -1.616
    },
    {
     "el": "O",
     "x": -0.69,
     "y": 0.585,
     "z": -2.837
    },
    {
     "el": "C",
     "x": -0.205,
     "y": -0.666,
     "z": -0.792
    },
    {
     "el": "C",
     "x": -0.036,
     "y": -1.889,
     "z": -1.71
    },
    {
     "el": "C",
     "x": 1.176,
     "y": -0.289,
     "z": -0.189
    },
    {
     "el": "C",
     "x": 1.928,
     "y": 0.747,
     "z": -0.622
    },
    {
     "el": "C",
     "x": 3.259,
     "y": 1.14,
     "z": -0.044
    },
    {
     "el": "C",
     "x": 3.573,
     "y": 0.452,
     "z": 1.281
    },
    {
     "el": "C",
     "x": 3.188,
     "y": -1.018,
     "z": 1.226
    },
    {
     "el": "C",
     "x": 1.695,
     "y": -1.181,
     "z": 0.932
    },
    {
     "el": "C",
     "x": -1.17,
     "y": -0.999,
     "z": 0.354
    },
    {
     "el": "O",
     "x": -1.341,
     "y": -2.156,
     "z": 0.748
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     2
    ],
    [
     2,
     4,
     1
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     2
    ],
    [
     5,
     7,
     1
    ],
    [
     7,
     8,
     1
    ],
    [
     7,
     9,
     1
    ],
    [
     9,
     10,
     2
    ],
    [
     10,
     11,
     1
    ],
    [
     11,
     12,
     1
    ],
    [
     12,
     13,
     1
    ],
    [
     13,
     14,
     1
    ],
    [
     7,
     15,
     1
    ],
    [
     15,
     16,
     2
    ],
    [
     15,
     1,
     1
    ],
    [
     14,
     9,
     1
    ]
   ]
  },
  "ROTCPJFWLNDKHU-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 6.089,
     "y": 0.109,
     "z": -0.41
    },
    {
     "el": "N",
     "x": 4.739,
     "y": -0.326,
     "z": -0.777
    },
    {
     "el": "C",
     "x": 4.608,
     "y": -0.348,
     "z": -2.236
    },
    {
     "el": "C",
     "x": 3.737,
     "y": 0.545,
     "z": -0.14
    },
    {
     "el": "C",
     "x": 2.298,
     "y": 0.038,
     "z": -0.3
    },
    {
     "el": "C",
     "x": 1.329,
     "y": 0.898,
     "z": 0.528
    },
    {
     "el": "N",
     "x": -0.088,
     "y": 0.567,
     "z": 0.255
    },
    {
     "el": "C",
     "x": -1.026,
     "y": 1.632,
     "z": 0.239
    },
    {
     "el": "C",
     "x": -0.796,
     "y": 2.793,
     "z": 1.016
    },
    {
     "el": "C",
     "x": -1.694,
     "y": 3.862,
     "z": 1.055
    },
    {
     "el": "C",
     "x": -2.867,
     "y": 3.8,
     "z": 0.324
    },
    {
     "el": "C",
     "x": -3.134,
     "y": 2.668,
     "z": -0.44
    },
    {
     "el": "C",
     "x": -2.231,
     "y": 1.58,
     "z": -0.5
    },
    {
     "el": "C",
     "x": -2.681,
     "y": 0.427,
     "z": -1.38
    },
    {
     "el": "C",
     "x": -1.665,
     "y": -0.647,
     "z": -1.752
    },
    {
     "el": "C",
     "x": -1.243,
     "y": -1.427,
     "z": -0.537
    },
    {
     "el": "C",
     "x": -1.615,
     "y": -2.772,
     "z": -0.382
    },
    {
     "el": "C",
     "x": -1.213,
     "y": -3.471,
     "z": 0.751
    },
    {
     "el": "O",
     "x": -1.554,
     "y": -4.777,
     "z": 0.939
    },
    {
     "el": "C",
     "x": -0.451,
     "y": -2.853,
     "z": 1.731
    },
    {
     "el": "C",
     "x": -0.08,
     "y": -1.516,
     "z": 1.577
    },
    {
     "el": "C",
     "x": -0.463,
     "y": -0.784,
     "z": 0.441
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     1,
     3,
     1
    ],
    [
     3,
     4,
     1
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     1
    ],
    [
     6,
     7,
     1
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     2
    ],
    [
     9,
     10,
     2
    ],
    [
     10,
     11,
     2
    ],
    [
     11,
     12,
     2
    ],
    [
     12,
     13,
     1
    ],
    [
     13,
     14,
     1
    ],
    [
     14,
     15,
     1
    ],
    [
     15,
     16,
     2
    ],
    [
     16,
     17,
     2
    ],
    [
     17,
     18,
     1
    ],
    [
     17,
     19,
     2
    ],
    [
     19,
     20,
     2
    ],
    [
     20,
     21,
     2
    ],
    [
     21,
     6,
     1
    ],
    [
     12,
     7,
     2
    ],
    [
     21,
     15,
     2
    ]
   ]
  },
  "QHSMEGADRFZVNE-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "O",
     "x": -3.054,
     "y": 1.032,
     "z": -1.962
    },
    {
     "el": "C",
     "x": -3.923,
     "y": 0.84,
     "z": -0.85
    },
    {
     "el": "C",
     "x": -3.373,
     "y": -0.275,
     "z": -0.029
    },
    {
     "el": "N",
     "x": -3.973,
     "y": -1.448,
     "z": 0.087
    },
    {
     "el": "C",
     "x": -3.073,
     "y": -2.271,
     "z": 0.697
    },
    {
     "el": "C",
     "x": -1.91,
     "y": -1.597,
     "z": 0.978
    },
    {
     "el": "N",
     "x": -2.112,
     "y": -0.296,
     "z": 0.562
    },
    {
     "el": "C",
     "x": -1.18,
     "y": 0.76,
     "z": 0.753
    },
    {
     "el": "C",
     "x": -1.648,
     "y": 2.039,
     "z": 1.091
    },
    {
     "el": "C",
     "x": -0.748,
     "y": 3.08,
     "z": 1.335
    },
    {
     "el": "C",
     "x": 0.621,
     "y": 2.846,
     "z": 1.259
    },
    {
     "el": "Cl",
     "x": 1.725,
     "y": 4.127,
     "z": 1.573
    },
    {
     "el": "C",
     "x": 1.103,
     "y": 1.581,
     "z": 0.937
    },
    {
     "el": "C",
     "x": 0.208,
     "y": 0.528,
     "z": 0.675
    },
    {
     "el": "C",
     "x": 0.798,
     "y": -0.781,
     "z": 0.246
    },
    {
     "el": "C",
     "x": 1.885,
     "y": -0.742,
     "z": -0.766
    },
    {
     "el": "C",
     "x": 1.667,
     "y": -0.114,
     "z": -1.999
    },
    {
     "el": "C",
     "x": 2.689,
     "y": -0.086,
     "z": -2.95
    },
    {
     "el": "C",
     "x": 3.922,
     "y": -0.682,
     "z": -2.673
    },
    {
     "el": "C",
     "x": 4.135,
     "y": -1.309,
     "z": -1.443
    },
    {
     "el": "C",
     "x": 3.116,
     "y": -1.338,
     "z": -0.495
    },
    {
     "el": "F",
     "x": 3.362,
     "y": -1.909,
     "z": 0.693
    },
    {
     "el": "N",
     "x": 0.422,
     "y": -1.944,
     "z": 0.658
    },
    {
     "el": "C",
     "x": -0.659,
     "y": -2.044,
     "z": 1.622
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     2
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     2
    ],
    [
     5,
     6,
     2
    ],
    [
     6,
     7,
     1
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     2
    ],
    [
     9,
     10,
     2
    ],
    [
     10,
     11,
     1
    ],
    [
     10,
     12,
     2
    ],
    [
     12,
     13,
     2
    ],
    [
     13,
     14,
     1
    ],
    [
     14,
     15,
     1
    ],
    [
     15,
     16,
     2
    ],
    [
     16,
     17,
     2
    ],
    [
     17,
     18,
     2
    ],
    [
     18,
     19,
     2
    ],
    [
     19,
     20,
     2
    ],
    [
     20,
     21,
     1
    ],
    [
     14,
     22,
     2
    ],
    [
     22,
     23,
     1
    ],
    [
     6,
     2,
     2
    ],
    [
     13,
     7,
     2
    ],
    [
     20,
     15,
     2
    ],
    [
     23,
     5,
     1
    ]
   ]
  },
  "XDXDZDZNSLXDNA-TZNDIEGXSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": -0.293,
     "y": -4.671,
     "z": 1.627
    },
    {
     "el": "C",
     "x": -1.247,
     "y": -3.693,
     "z": 0.987
    },
    {
     "el": "O",
     "x": -2.119,
     "y": -3.146,
     "z": 1.665
    },
    {
     "el": "C",
     "x": -1.116,
     "y": -3.443,
     "z": -0.531
    },
    {
     "el": "O",
     "x": -1.552,
     "y": -4.646,
     "z": -1.185
    },
    {
     "el": "C",
     "x": 0.326,
     "y": -3.159,
     "z": -0.963
    },
    {
     "el": "C",
     "x": 0.831,
     "y": -1.818,
     "z": -0.482
    },
    {
     "el": "C",
     "x": 2.211,
     "y": -1.606,
     "z": -0.318
    },
    {
     "el": "O",
     "x": 3.04,
     "y": -2.659,
     "z": -0.615
    },
    {
     "el": "C",
     "x": 2.71,
     "y": -0.376,
     "z": 0.138
    },
    {
     "el": "C",
     "x": 1.824,
     "y": 0.653,
     "z": 0.447
    },
    {
     "el": "C",
     "x": 0.442,
     "y": 0.453,
     "z": 0.277
    },
    {
     "el": "O",
     "x": -0.466,
     "y": 1.428,
     "z": 0.615
    },
    {
     "el": "C",
     "x": -0.069,
     "y": -0.763,
     "z": -0.224
    },
    {
     "el": "C",
     "x": -1.57,
     "y": -0.93,
     "z": -0.435
    },
    {
     "el": "O",
     "x": -1.988,
     "y": 0.065,
     "z": -1.381
    },
    {
     "el": "C",
     "x": -3.206,
     "y": 0.704,
     "z": -1.0
    },
    {
     "el": "C",
     "x": -3.429,
     "y": 1.874,
     "z": -1.963
    },
    {
     "el": "C",
     "x": -4.914,
     "y": 2.243,
     "z": -2.09
    },
    {
     "el": "N",
     "x": -5.067,
     "y": 3.68,
     "z": -2.398
    },
    {
     "el": "C",
     "x": -5.687,
     "y": 1.853,
     "z": -0.818
    },
    {
     "el": "O",
     "x": -5.191,
     "y": 2.635,
     "z": 0.277
    },
    {
     "el": "C",
     "x": -5.522,
     "y": 0.335,
     "z": -0.565
    },
    {
     "el": "C",
     "x": -5.657,
     "y": -0.069,
     "z": 0.899
    },
    {
     "el": "O",
     "x": -4.299,
     "y": -0.202,
     "z": -1.097
    },
    {
     "el": "C",
     "x": -1.992,
     "y": -2.289,
     "z": -1.009
    },
    {
     "el": "C",
     "x": 2.34,
     "y": 1.944,
     "z": 0.951
    },
    {
     "el": "O",
     "x": 1.556,
     "y": 2.847,
     "z": 1.23
    },
    {
     "el": "C",
     "x": 3.791,
     "y": 2.142,
     "z": 1.114
    },
    {
     "el": "C",
     "x": 4.28,
     "y": 3.368,
     "z": 1.585
    },
    {
     "el": "C",
     "x": 5.654,
     "y": 3.558,
     "z": 1.74
    },
    {
     "el": "C",
     "x": 6.541,
     "y": 2.528,
     "z": 1.425
    },
    {
     "el": "C",
     "x": 6.055,
     "y": 1.307,
     "z": 0.956
    },
    {
     "el": "C",
     "x": 4.676,
     "y": 1.116,
     "z": 0.8
    },
    {
     "el": "C",
     "x": 4.165,
     "y": -0.175,
     "z": 0.306
    },
    {
     "el": "O",
     "x": 4.94,
     "y": -1.087,
     "z": 0.034
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     2
    ],
    [
     1,
     3,
     1
    ],
    [
     3,
     4,
     1
    ],
    [
     3,
     5,
     1
    ],
    [
     5,
     6,
     1
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     1
    ],
    [
     7,
     9,
     2
    ],
    [
     9,
     10,
     2
    ],
    [
     10,
     11,
     2
    ],
    [
     11,
     12,
     1
    ],
    [
     11,
     13,
     2
    ],
    [
     13,
     14,
     1
    ],
    [
     14,
     15,
     1
    ],
    [
     15,
     16,
     1
    ],
    [
     16,
     17,
     1
    ],
    [
     17,
     18,
     1
    ],
    [
     18,
     19,
     1
    ],
    [
     18,
     20,
     1
    ],
    [
     20,
     21,
     1
    ],
    [
     20,
     22,
     1
    ],
    [
     22,
     23,
     1
    ],
    [
     22,
     24,
     1
    ],
    [
     14,
     25,
     1
    ],
    [
     10,
     26,
     1
    ],
    [
     26,
     27,
     2
    ],
    [
     26,
     28,
     1
    ],
    [
     28,
     29,
     2
    ],
    [
     29,
     30,
     2
    ],
    [
     30,
     31,
     2
    ],
    [
     31,
     32,
     2
    ],
    [
     32,
     33,
     2
    ],
    [
     33,
     34,
     1
    ],
    [
     34,
     35,
     2
    ],
    [
     25,
     3,
     1
    ],
    [
     33,
     28,
     2
    ],
    [
     13,
     6,
     2
    ],
    [
     24,
     16,
     1
    ],
    [
     34,
     9,
     1
    ]
   ]
  },
  "HPMRFMKYPGXPEP-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": -3.304,
     "y": 1.438,
     "z": -0.328
    },
    {
     "el": "C",
     "x": -3.28,
     "y": 0.94,
     "z": 0.975
    },
    {
     "el": "C",
     "x": -2.283,
     "y": 0.043,
     "z": 1.361
    },
    {
     "el": "C",
     "x": -1.313,
     "y": -0.359,
     "z": 0.444
    },
    {
     "el": "C",
     "x": -1.353,
     "y": 0.119,
     "z": -0.867
    },
    {
     "el": "C",
     "x": -2.338,
     "y": 1.029,
     "z": -1.249
    },
    {
     "el": "O",
     "x": -0.449,
     "y": -0.245,
     "z": -1.827
    },
    {
     "el": "C",
     "x": 0.245,
     "y": -1.444,
     "z": -1.465
    },
    {
     "el": "C",
     "x": 0.714,
     "y": -1.436,
     "z": -0.015
    },
    {
     "el": "C",
     "x": 1.884,
     "y": -0.471,
     "z": 0.178
    },
    {
     "el": "N",
     "x": 3.096,
     "y": -0.787,
     "z": -0.215
    },
    {
     "el": "C",
     "x": 3.92,
     "y": 0.397,
     "z": 0.172
    },
    {
     "el": "C",
     "x": 3.061,
     "y": 1.232,
     "z": 1.126
    },
    {
     "el": "N",
     "x": 1.745,
     "y": 0.75,
     "z": 0.795
    },
    {
     "el": "O",
     "x": -0.346,
     "y": -1.206,
     "z": 0.914
    }
   ],
   "bonds": [
    [
     0,
     1,
     2
    ],
    [
     1,
     2,
     2
    ],
    [
     2,
     3,
     2
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     2
    ],
    [
     4,
     6,
     1
    ],
    [
     6,
     7,
     1
    ],
    [
     7,
     8,
     1
    ],
    [
     8,
     9,
     1
    ],
    [
     9,
     10,
     2
    ],
    [
     10,
     11,
     1
    ],
    [
     11,
     12,
     1
    ],
    [
     12,
     13,
     1
    ],
    [
     8,
     14,
     1
    ],
    [
     5,
     0,
     2
    ],
    [
     13,
     9,
     1
    ],
    [
     14,
     3,
     1
    ]
   ]
  },
  "SQKXYSGRELMAAU-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 3.89,
     "y": 1.394,
     "z": -0.833
    },
    {
     "el": "C",
     "x": 3.947,
     "y": 0.024,
     "z": -0.265
    },
    {
     "el": "N",
     "x": 5.041,
     "y": -0.596,
     "z": 0.133
    },
    {
     "el": "C",
     "x": 4.637,
     "y": -1.825,
     "z": 0.581
    },
    {
     "el": "C",
     "x": 3.277,
     "y": -1.965,
     "z": 0.454
    },
    {
     "el": "N",
     "x": 2.846,
     "y": -0.781,
     "z": -0.08
    },
    {
     "el": "C",
     "x": 1.464,
     "y": -0.471,
     "z": -0.413
    },
    {
     "el": "C",
     "x": 0.74,
     "y": 0.223,
     "z": 0.745
    },
    {
     "el": "C",
     "x": -0.817,
     "y": 0.374,
     "z": 0.589
    },
    {
     "el": "C",
     "x": -1.324,
     "y": 1.034,
     "z": 1.929
    },
    {
     "el": "N",
     "x": -2.671,
     "y": 1.239,
     "z": 2.066
    },
    {
     "el": "O",
     "x": -0.582,
     "y": 1.408,
     "z": 2.836
    },
    {
     "el": "C",
     "x": -1.549,
     "y": -0.998,
     "z": 0.477
    },
    {
     "el": "C",
     "x": -1.075,
     "y": -2.135,
     "z": 1.162
    },
    {
     "el": "C",
     "x": -1.751,
     "y": -3.358,
     "z": 1.099
    },
    {
     "el": "C",
     "x": -2.929,
     "y": -3.47,
     "z": 0.37
    },
    {
     "el": "C",
     "x": -3.442,
     "y": -2.357,
     "z": -0.284
    },
    {
     "el": "C",
     "x": -2.768,
     "y": -1.134,
     "z": -0.221
    },
    {
     "el": "C",
     "x": -1.03,
     "y": 1.339,
     "z": -0.618
    },
    {
     "el": "C",
     "x": -1.09,
     "y": 2.734,
     "z": -0.431
    },
    {
     "el": "C",
     "x": -1.233,
     "y": 3.607,
     "z": -1.513
    },
    {
     "el": "C",
     "x": -1.299,
     "y": 3.109,
     "z": -2.81
    },
    {
     "el": "C",
     "x": -1.212,
     "y": 1.739,
     "z": -3.028
    },
    {
     "el": "C",
     "x": -1.07,
     "y": 0.866,
     "z": -1.946
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     2
    ],
    [
     2,
     3,
     2
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     2
    ],
    [
     5,
     6,
     1
    ],
    [
     6,
     7,
     1
    ],
    [
     7,
     8,
     1
    ],
    [
     8,
     9,
     1
    ],
    [
     9,
     10,
     1
    ],
    [
     9,
     11,
     2
    ],
    [
     8,
     12,
     1
    ],
    [
     12,
     13,
     2
    ],
    [
     13,
     14,
     2
    ],
    [
     14,
     15,
     2
    ],
    [
     15,
     16,
     2
    ],
    [
     16,
     17,
     2
    ],
    [
     8,
     18,
     1
    ],
    [
     18,
     19,
     2
    ],
    [
     19,
     20,
     2
    ],
    [
     20,
     21,
     2
    ],
    [
     21,
     22,
     2
    ],
    [
     22,
     23,
     2
    ],
    [
     5,
     1,
     2
    ],
    [
     17,
     12,
     2
    ],
    [
     23,
     18,
     2
    ]
   ]
  },
  "BCGWQEUPMDMJNV-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 5.122,
     "y": 1.254,
     "z": -0.011
    },
    {
     "el": "N",
     "x": 4.744,
     "y": 0.279,
     "z": 1.008
    },
    {
     "el": "C",
     "x": 5.132,
     "y": -1.071,
     "z": 0.61
    },
    {
     "el": "C",
     "x": 3.33,
     "y": 0.376,
     "z": 1.397
    },
    {
     "el": "C",
     "x": 2.291,
     "y": 0.09,
     "z": 0.304
    },
    {
     "el": "C",
     "x": 0.871,
     "y": 0.216,
     "z": 0.871
    },
    {
     "el": "N",
     "x": -0.152,
     "y": 0.094,
     "z": -0.205
    },
    {
     "el": "C",
     "x": -0.946,
     "y": 1.272,
     "z": -0.311
    },
    {
     "el": "C",
     "x": -0.29,
     "y": 2.439,
     "z": -0.771
    },
    {
     "el": "C",
     "x": -0.961,
     "y": 3.648,
     "z": -0.96
    },
    {
     "el": "C",
     "x": -2.319,
     "y": 3.721,
     "z": -0.704
    },
    {
     "el": "C",
     "x": -2.993,
     "y": 2.587,
     "z": -0.256
    },
    {
     "el": "C",
     "x": -2.325,
     "y": 1.357,
     "z": -0.04
    },
    {
     "el": "C",
     "x": -3.191,
     "y": 0.222,
     "z": 0.458
    },
    {
     "el": "C",
     "x": -2.493,
     "y": -0.847,
     "z": 1.29
    },
    {
     "el": "C",
     "x": -1.689,
     "y": -1.754,
     "z": 0.404
    },
    {
     "el": "C",
     "x": -2.041,
     "y": -3.109,
     "z": 0.281
    },
    {
     "el": "C",
     "x": -1.327,
     "y": -3.956,
     "z": -0.566
    },
    {
     "el": "C",
     "x": -0.259,
     "y": -3.456,
     "z": -1.302
    },
    {
     "el": "C",
     "x": 0.098,
     "y": -2.113,
     "z": -1.178
    },
    {
     "el": "C",
     "x": -0.601,
     "y": -1.246,
     "z": -0.32
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     1,
     3,
     1
    ],
    [
     3,
     4,
     1
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     1
    ],
    [
     6,
     7,
     1
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     2
    ],
    [
     9,
     10,
     2
    ],
    [
     10,
     11,
     2
    ],
    [
     11,
     12,
     2
    ],
    [
     12,
     13,
     1
    ],
    [
     13,
     14,
     1
    ],
    [
     14,
     15,
     1
    ],
    [
     15,
     16,
     2
    ],
    [
     16,
     17,
     2
    ],
    [
     17,
     18,
     2
    ],
    [
     18,
     19,
     2
    ],
    [
     19,
     20,
     2
    ],
    [
     20,
     6,
     1
    ],
    [
     12,
     7,
     2
    ],
    [
     20,
     15,
     2
    ]
   ]
  },
  "QRXWMOHMRWLFEY-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "N",
     "x": -3.563,
     "y": -0.109,
     "z": -0.687
    },
    {
     "el": "N",
     "x": -2.225,
     "y": 0.326,
     "z": -0.553
    },
    {
     "el": "C",
     "x": -1.304,
     "y": -0.517,
     "z": 0.061
    },
    {
     "el": "O",
     "x": -1.613,
     "y": -1.602,
     "z": 0.546
    },
    {
     "el": "C",
     "x": 0.11,
     "y": -0.061,
     "z": 0.075
    },
    {
     "el": "C",
     "x": 0.458,
     "y": 1.289,
     "z": 0.023
    },
    {
     "el": "C",
     "x": 1.804,
     "y": 1.61,
     "z": 0.048
    },
    {
     "el": "N",
     "x": 2.793,
     "y": 0.695,
     "z": 0.123
    },
    {
     "el": "C",
     "x": 2.427,
     "y": -0.603,
     "z": 0.191
    },
    {
     "el": "C",
     "x": 1.112,
     "y": -1.028,
     "z": 0.174
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     2
    ],
    [
     2,
     4,
     1
    ],
    [
     4,
     5,
     2
    ],
    [
     5,
     6,
     2
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     2
    ],
    [
     9,
     4,
     2
    ]
   ]
  },
  "MOYKHGMNXAOIAT-JGWLITMVSA-N": {
   "atoms": [
    {
     "el": "O",
     "x": -3.656,
     "y": 0.905,
     "z": 0.927
    },
    {
     "el": "N",
     "x": -3.107,
     "y": 1.842,
     "z": 0.349
    },
    {
     "el": "O",
     "x": -3.331,
     "y": 3.048,
     "z": 0.409
    },
    {
     "el": "O",
     "x": -2.024,
     "y": 1.529,
     "z": -0.506
    },
    {
     "el": "C",
     "x": -1.787,
     "y": 0.124,
     "z": -0.627
    },
    {
     "el": "C",
     "x": -0.871,
     "y": -0.081,
     "z": -1.828
    },
    {
     "el": "O",
     "x": 0.485,
     "y": 0.077,
     "z": -1.369
    },
    {
     "el": "C",
     "x": 0.488,
     "y": 0.015,
     "z": 0.071
    },
    {
     "el": "C",
     "x": -0.912,
     "y": -0.382,
     "z": 0.504
    },
    {
     "el": "O",
     "x": -0.939,
     "y": -1.824,
     "z": 0.571
    },
    {
     "el": "C",
     "x": 0.397,
     "y": -2.31,
     "z": 0.355
    },
    {
     "el": "C",
     "x": 1.337,
     "y": -1.137,
     "z": 0.581
    },
    {
     "el": "O",
     "x": 2.547,
     "y": -1.345,
     "z": -0.13
    },
    {
     "el": "N",
     "x": 3.537,
     "y": -0.38,
     "z": 0.161
    },
    {
     "el": "O",
     "x": 4.571,
     "y": -0.549,
     "z": -0.482
    },
    {
     "el": "O",
     "x": 3.265,
     "y": 0.466,
     "z": 1.014
    }
   ],
   "bonds": [
    [
     0,
     1,
     2
    ],
    [
     1,
     2,
     1
    ],
    [
     1,
     3,
     1
    ],
    [
     3,
     4,
     1
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     1
    ],
    [
     6,
     7,
     1
    ],
    [
     7,
     8,
     1
    ],
    [
     8,
     9,
     1
    ],
    [
     9,
     10,
     1
    ],
    [
     10,
     11,
     1
    ],
    [
     11,
     12,
     1
    ],
    [
     12,
     13,
     1
    ],
    [
     13,
     14,
     2
    ],
    [
     13,
     15,
     1
    ],
    [
     8,
     4,
     1
    ],
    [
     11,
     7,
     1
    ]
   ]
  },
  "YWXYYJSYQOXTPL-SLPGGIOYSA-N": {
   "atoms": [
    {
     "el": "O",
     "x": 3.751,
     "y": -1.28,
     "z": 0.466
    },
    {
     "el": "N",
     "x": 2.988,
     "y": -0.371,
     "z": 0.146
    },
    {
     "el": "O",
     "x": 3.227,
     "y": 0.816,
     "z": -0.078
    },
    {
     "el": "O",
     "x": 1.646,
     "y": -0.793,
     "z": 0.033
    },
    {
     "el": "C",
     "x": 0.756,
     "y": 0.246,
     "z": -0.343
    },
    {
     "el": "C",
     "x": 0.382,
     "y": 1.19,
     "z": 0.791
    },
    {
     "el": "O",
     "x": -0.919,
     "y": 1.722,
     "z": 0.481
    },
    {
     "el": "C",
     "x": -1.51,
     "y": 0.893,
     "z": -0.543
    },
    {
     "el": "C",
     "x": -0.606,
     "y": -0.316,
     "z": -0.706
    },
    {
     "el": "O",
     "x": -1.053,
     "y": -1.31,
     "z": 0.243
    },
    {
     "el": "C",
     "x": -2.316,
     "y": -0.88,
     "z": 0.786
    },
    {
     "el": "C",
     "x": -2.808,
     "y": 0.28,
     "z": -0.071
    },
    {
     "el": "O",
     "x": -3.538,
     "y": -0.197,
     "z": -1.204
    }
   ],
   "bonds": [
    [
     0,
     1,
     2
    ],
    [
     1,
     2,
     1
    ],
    [
     1,
     3,
     1
    ],
    [
     3,
     4,
     1
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     1
    ],
    [
     6,
     7,
     1
    ],
    [
     7,
     8,
     1
    ],
    [
     8,
     9,
     1
    ],
    [
     9,
     10,
     1
    ],
    [
     10,
     11,
     1
    ],
    [
     11,
     12,
     1
    ],
    [
     8,
     4,
     1
    ],
    [
     11,
     7,
     1
    ]
   ]
  },
  "FPCCSQOGAWCVBH-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "O",
     "x": 3.688,
     "y": -2.148,
     "z": -0.347
    },
    {
     "el": "C",
     "x": 4.004,
     "y": -1.026,
     "z": 0.047
    },
    {
     "el": "C",
     "x": 5.154,
     "y": -0.346,
     "z": -0.63
    },
    {
     "el": "C",
     "x": 5.887,
     "y": 0.682,
     "z": -0.021
    },
    {
     "el": "C",
     "x": 6.954,
     "y": 1.277,
     "z": -0.7
    },
    {
     "el": "C",
     "x": 7.289,
     "y": 0.841,
     "z": -1.978
    },
    {
     "el": "F",
     "x": 8.313,
     "y": 1.415,
     "z": -2.622
    },
    {
     "el": "C",
     "x": 6.58,
     "y": -0.182,
     "z": -2.592
    },
    {
     "el": "C",
     "x": 5.513,
     "y": -0.779,
     "z": -1.917
    },
    {
     "el": "C",
     "x": 3.302,
     "y": -0.34,
     "z": 1.227
    },
    {
     "el": "C",
     "x": 2.711,
     "y": 1.03,
     "z": 0.841
    },
    {
     "el": "C",
     "x": 1.188,
     "y": 1.103,
     "z": 0.98
    },
    {
     "el": "N",
     "x": 0.601,
     "y": -0.062,
     "z": 0.338
    },
    {
     "el": "C",
     "x": -0.835,
     "y": 0.06,
     "z": 0.053
    },
    {
     "el": "C",
     "x": -1.762,
     "y": 0.344,
     "z": 1.255
    },
    {
     "el": "N",
     "x": -3.161,
     "y": 0.426,
     "z": 0.845
    },
    {
     "el": "C",
     "x": -3.637,
     "y": 1.652,
     "z": 0.411
    },
    {
     "el": "O",
     "x": -2.96,
     "y": 2.678,
     "z": 0.367
    },
    {
     "el": "N",
     "x": -4.94,
     "y": 1.698,
     "z": 0.006
    },
    {
     "el": "C",
     "x": -5.785,
     "y": 0.592,
     "z": -0.019
    },
    {
     "el": "C",
     "x": -7.106,
     "y": 0.731,
     "z": -0.443
    },
    {
     "el": "C",
     "x": -7.943,
     "y": -0.387,
     "z": -0.472
    },
    {
     "el": "C",
     "x": -7.461,
     "y": -1.637,
     "z": -0.079
    },
    {
     "el": "C",
     "x": -6.138,
     "y": -1.773,
     "z": 0.344
    },
    {
     "el": "C",
     "x": -5.302,
     "y": -0.652,
     "z": 0.373
    },
    {
     "el": "C",
     "x": -3.897,
     "y": -0.757,
     "z": 0.81
    },
    {
     "el": "O",
     "x": -3.441,
     "y": -1.858,
     "z": 1.11
    },
    {
     "el": "C",
     "x": 0.957,
     "y": -1.332,
     "z": 0.979
    },
    {
     "el": "C",
     "x": 2.228,
     "y": -1.252,
     "z": 1.836
    }
   ],
   "bonds": [
    [
     0,
     1,
     2
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     2
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     2
    ],
    [
     5,
     6,
     1
    ],
    [
     5,
     7,
     2
    ],
    [
     7,
     8,
     2
    ],
    [
     1,
     9,
     1
    ],
    [
     9,
     10,
     1
    ],
    [
     10,
     11,
     1
    ],
    [
     11,
     12,
     1
    ],
    [
     12,
     13,
     1
    ],
    [
     13,
     14,
     1
    ],
    [
     14,
     15,
     1
    ],
    [
     15,
     16,
     2
    ],
    [
     16,
     17,
     2
    ],
    [
     16,
     18,
     2
    ],
    [
     18,
     19,
     2
    ],
    [
     19,
     20,
     2
    ],
    [
     20,
     21,
     2
    ],
    [
     21,
     22,
     2
    ],
    [
     22,
     23,
     2
    ],
    [
     23,
     24,
     2
    ],
    [
     24,
     25,
     2
    ],
    [
     25,
     26,
     2
    ],
    [
     12,
     27,
     1
    ],
    [
     27,
     28,
     1
    ],
    [
     8,
     2,
     2
    ],
    [
     28,
     9,
     1
    ],
    [
     25,
     15,
     2
    ],
    [
     24,
     19,
     2
    ]
   ]
  },
  "JTEGQNOMFQHVDC-NKWVEPMBSA-N": {
   "atoms": [
    {
     "el": "N",
     "x": 4.708,
     "y": 0.338,
     "z": -0.362
    },
    {
     "el": "C",
     "x": 3.347,
     "y": 0.312,
     "z": -0.228
    },
    {
     "el": "C",
     "x": 2.56,
     "y": -0.693,
     "z": -0.966
    },
    {
     "el": "C",
     "x": 1.24,
     "y": -0.633,
     "z": -0.799
    },
    {
     "el": "N",
     "x": 0.669,
     "y": 0.323,
     "z": 0.011
    },
    {
     "el": "C",
     "x": -0.77,
     "y": 0.37,
     "z": 0.249
    },
    {
     "el": "C",
     "x": -1.168,
     "y": -0.338,
     "z": 1.549
    },
    {
     "el": "S",
     "x": -2.938,
     "y": -0.626,
     "z": 1.355
    },
    {
     "el": "C",
     "x": -2.862,
     "y": -0.346,
     "z": -0.442
    },
    {
     "el": "C",
     "x": -3.548,
     "y": -1.463,
     "z": -1.238
    },
    {
     "el": "O",
     "x": -4.965,
     "y": -1.418,
     "z": -1.103
    },
    {
     "el": "O",
     "x": -1.481,
     "y": -0.273,
     "z": -0.826
    },
    {
     "el": "C",
     "x": 1.455,
     "y": 1.226,
     "z": 0.733
    },
    {
     "el": "O",
     "x": 0.937,
     "y": 2.025,
     "z": 1.511
    },
    {
     "el": "N",
     "x": 2.817,
     "y": 1.196,
     "z": 0.557
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     2
    ],
    [
     2,
     3,
     2
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     1
    ],
    [
     6,
     7,
     1
    ],
    [
     7,
     8,
     1
    ],
    [
     8,
     9,
     1
    ],
    [
     9,
     10,
     1
    ],
    [
     8,
     11,
     1
    ],
    [
     4,
     12,
     2
    ],
    [
     12,
     13,
     2
    ],
    [
     12,
     14,
     2
    ],
    [
     14,
     1,
     2
    ],
    [
     11,
     5,
     1
    ]
   ]
  },
  "PVCULFYROUOVGJ-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 2.847,
     "y": -1.256,
     "z": 2.536
    },
    {
     "el": "N",
     "x": 1.762,
     "y": -0.96,
     "z": 1.64
    },
    {
     "el": "C",
     "x": 1.932,
     "y": -0.132,
     "z": 0.556
    },
    {
     "el": "O",
     "x": 2.971,
     "y": 0.48,
     "z": 0.35
    },
    {
     "el": "N",
     "x": 0.808,
     "y": -0.076,
     "z": -0.315
    },
    {
     "el": "N",
     "x": -0.461,
     "y": -0.519,
     "z": 0.145
    },
    {
     "el": "C",
     "x": -1.089,
     "y": -1.676,
     "z": -0.558
    },
    {
     "el": "C",
     "x": -2.404,
     "y": -1.429,
     "z": -1.296
    },
    {
     "el": "Cl",
     "x": -3.811,
     "y": -1.865,
     "z": -0.285
    },
    {
     "el": "S",
     "x": -1.326,
     "y": 0.662,
     "z": 1.018
    },
    {
     "el": "C",
     "x": -1.898,
     "y": -0.276,
     "z": 2.419
    },
    {
     "el": "O",
     "x": -2.463,
     "y": 1.106,
     "z": 0.247
    },
    {
     "el": "O",
     "x": -0.369,
     "y": 1.628,
     "z": 1.523
    },
    {
     "el": "S",
     "x": 0.854,
     "y": 0.787,
     "z": -1.779
    },
    {
     "el": "C",
     "x": 1.059,
     "y": 2.481,
     "z": -1.263
    },
    {
     "el": "O",
     "x": -0.443,
     "y": 0.673,
     "z": -2.421
    },
    {
     "el": "O",
     "x": 2.032,
     "y": 0.374,
     "z": -2.516
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     2
    ],
    [
     2,
     4,
     1
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     1
    ],
    [
     6,
     7,
     1
    ],
    [
     7,
     8,
     1
    ],
    [
     5,
     9,
     1
    ],
    [
     9,
     10,
     1
    ],
    [
     9,
     11,
     2
    ],
    [
     9,
     12,
     2
    ],
    [
     4,
     13,
     1
    ],
    [
     13,
     14,
     1
    ],
    [
     13,
     15,
     2
    ],
    [
     13,
     16,
     2
    ]
   ]
  },
  "BMPDWHIDQYTSHX-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "N",
     "x": -1.423,
     "y": 2.398,
     "z": -1.762
    },
    {
     "el": "C",
     "x": -0.351,
     "y": 2.215,
     "z": -0.932
    },
    {
     "el": "O",
     "x": 0.431,
     "y": 3.155,
     "z": -0.808
    },
    {
     "el": "N",
     "x": -0.212,
     "y": 0.926,
     "z": -0.395
    },
    {
     "el": "C",
     "x": -1.323,
     "y": 0.028,
     "z": -0.174
    },
    {
     "el": "C",
     "x": -2.57,
     "y": 0.592,
     "z": 0.181
    },
    {
     "el": "C",
     "x": -3.697,
     "y": -0.19,
     "z": 0.441
    },
    {
     "el": "C",
     "x": -3.606,
     "y": -1.568,
     "z": 0.365
    },
    {
     "el": "C",
     "x": -2.389,
     "y": -2.155,
     "z": 0.032
    },
    {
     "el": "C",
     "x": -1.236,
     "y": -1.38,
     "z": -0.242
    },
    {
     "el": "C",
     "x": -0.01,
     "y": -2.186,
     "z": -0.613
    },
    {
     "el": "C",
     "x": 1.238,
     "y": -1.434,
     "z": -1.062
    },
    {
     "el": "O",
     "x": 2.244,
     "y": -2.382,
     "z": -1.433
    },
    {
     "el": "C",
     "x": 1.714,
     "y": -0.543,
     "z": 0.054
    },
    {
     "el": "C",
     "x": 2.876,
     "y": -0.824,
     "z": 0.792
    },
    {
     "el": "C",
     "x": 3.311,
     "y": 0.041,
     "z": 1.795
    },
    {
     "el": "C",
     "x": 2.594,
     "y": 1.2,
     "z": 2.069
    },
    {
     "el": "C",
     "x": 1.436,
     "y": 1.489,
     "z": 1.346
    },
    {
     "el": "C",
     "x": 0.974,
     "y": 0.616,
     "z": 0.348
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     2
    ],
    [
     1,
     3,
     1
    ],
    [
     3,
     4,
     1
    ],
    [
     4,
     5,
     2
    ],
    [
     5,
     6,
     2
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     2
    ],
    [
     9,
     10,
     1
    ],
    [
     10,
     11,
     1
    ],
    [
     11,
     12,
     1
    ],
    [
     11,
     13,
     1
    ],
    [
     13,
     14,
     2
    ],
    [
     14,
     15,
     2
    ],
    [
     15,
     16,
     2
    ],
    [
     16,
     17,
     2
    ],
    [
     17,
     18,
     2
    ],
    [
     18,
     3,
     1
    ],
    [
     9,
     4,
     2
    ],
    [
     18,
     13,
     2
    ]
   ]
  },
  "FJIKWRGCXUCUIG-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": -3.385,
     "y": -0.003,
     "z": 2.041
    },
    {
     "el": "N",
     "x": -2.429,
     "y": -0.338,
     "z": 0.992
    },
    {
     "el": "C",
     "x": -2.289,
     "y": -1.699,
     "z": 0.683
    },
    {
     "el": "O",
     "x": -2.827,
     "y": -2.584,
     "z": 1.358
    },
    {
     "el": "C",
     "x": -1.458,
     "y": -2.054,
     "z": -0.581
    },
    {
     "el": "O",
     "x": -1.706,
     "y": -3.394,
     "z": -0.975
    },
    {
     "el": "N",
     "x": -0.061,
     "y": -1.832,
     "z": -0.24
    },
    {
     "el": "C",
     "x": 0.34,
     "y": -0.611,
     "z": -0.137
    },
    {
     "el": "C",
     "x": 1.762,
     "y": -0.402,
     "z": 0.236
    },
    {
     "el": "C",
     "x": 2.034,
     "y": 0.096,
     "z": 1.517
    },
    {
     "el": "C",
     "x": 3.355,
     "y": 0.294,
     "z": 1.918
    },
    {
     "el": "C",
     "x": 4.401,
     "y": -0.006,
     "z": 1.045
    },
    {
     "el": "C",
     "x": 4.13,
     "y": -0.504,
     "z": -0.231
    },
    {
     "el": "C",
     "x": 2.809,
     "y": -0.707,
     "z": -0.641
    },
    {
     "el": "Cl",
     "x": 2.536,
     "y": -1.268,
     "z": -2.25
    },
    {
     "el": "C",
     "x": -0.513,
     "y": 0.599,
     "z": -0.321
    },
    {
     "el": "C",
     "x": 0.044,
     "y": 1.671,
     "z": -1.044
    },
    {
     "el": "C",
     "x": -0.648,
     "y": 2.871,
     "z": -1.164
    },
    {
     "el": "Cl",
     "x": 0.044,
     "y": 4.176,
     "z": -2.043
    },
    {
     "el": "C",
     "x": -1.892,
     "y": 3.021,
     "z": -0.569
    },
    {
     "el": "C",
     "x": -2.455,
     "y": 1.956,
     "z": 0.141
    },
    {
     "el": "C",
     "x": -1.792,
     "y": 0.719,
     "z": 0.266
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     2
    ],
    [
     2,
     4,
     1
    ],
    [
     4,
     5,
     1
    ],
    [
     4,
     6,
     1
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     1
    ],
    [
     8,
     9,
     2
    ],
    [
     9,
     10,
     2
    ],
    [
     10,
     11,
     2
    ],
    [
     11,
     12,
     2
    ],
    [
     12,
     13,
     2
    ],
    [
     13,
     14,
     1
    ],
    [
     7,
     15,
     1
    ],
    [
     15,
     16,
     2
    ],
    [
     16,
     17,
     2
    ],
    [
     17,
     18,
     1
    ],
    [
     17,
     19,
     2
    ],
    [
     19,
     20,
     2
    ],
    [
     20,
     21,
     2
    ],
    [
     21,
     1,
     1
    ],
    [
     13,
     8,
     2
    ],
    [
     21,
     15,
     2
    ]
   ]
  },
  "ZKZFPRUSWCYSGT-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": -6.366,
     "y": -1.878,
     "z": 1.66
    },
    {
     "el": "C",
     "x": -5.084,
     "y": -1.044,
     "z": 1.714
    },
    {
     "el": "C",
     "x": -4.447,
     "y": -1.189,
     "z": 3.096
    },
    {
     "el": "O",
     "x": -5.364,
     "y": 0.358,
     "z": 1.533
    },
    {
     "el": "C",
     "x": -5.647,
     "y": 0.674,
     "z": 0.222
    },
    {
     "el": "C",
     "x": -6.991,
     "y": 0.981,
     "z": -0.036
    },
    {
     "el": "C",
     "x": -7.411,
     "y": 1.25,
     "z": -1.332
    },
    {
     "el": "C",
     "x": -6.485,
     "y": 1.22,
     "z": -2.367
    },
    {
     "el": "C",
     "x": -5.135,
     "y": 0.952,
     "z": -2.098
    },
    {
     "el": "C",
     "x": -4.664,
     "y": 0.709,
     "z": -0.795
    },
    {
     "el": "N",
     "x": -3.305,
     "y": 0.519,
     "z": -0.538
    },
    {
     "el": "C",
     "x": -2.72,
     "y": 1.242,
     "z": 0.612
    },
    {
     "el": "C",
     "x": -1.381,
     "y": 1.915,
     "z": 0.227
    },
    {
     "el": "N",
     "x": -0.35,
     "y": 0.973,
     "z": -0.265
    },
    {
     "el": "C",
     "x": 0.685,
     "y": 1.696,
     "z": -1.016
    },
    {
     "el": "C",
     "x": 1.938,
     "y": 0.881,
     "z": -1.269
    },
    {
     "el": "C",
     "x": 2.562,
     "y": 0.916,
     "z": -2.526
    },
    {
     "el": "C",
     "x": 3.726,
     "y": 0.181,
     "z": -2.769
    },
    {
     "el": "C",
     "x": 4.292,
     "y": -0.586,
     "z": -1.752
    },
    {
     "el": "C",
     "x": 3.697,
     "y": -0.602,
     "z": -0.487
    },
    {
     "el": "C",
     "x": 4.273,
     "y": -1.422,
     "z": 0.602
    },
    {
     "el": "O",
     "x": 3.559,
     "y": -2.28,
     "z": 1.115
    },
    {
     "el": "N",
     "x": 5.595,
     "y": -1.192,
     "z": 0.986
    },
    {
     "el": "C",
     "x": 6.177,
     "y": -2.087,
     "z": 1.984
    },
    {
     "el": "C",
     "x": 7.698,
     "y": -2.086,
     "z": 1.92
    },
    {
     "el": "C",
     "x": 8.282,
     "y": -0.688,
     "z": 2.126
    },
    {
     "el": "C",
     "x": 7.313,
     "y": 0.428,
     "z": 1.735
    },
    {
     "el": "C",
     "x": 6.363,
     "y": 0.001,
     "z": 0.621
    },
    {
     "el": "C",
     "x": 2.521,
     "y": 0.115,
     "z": -0.247
    },
    {
     "el": "C",
     "x": -0.964,
     "y": -0.131,
     "z": -1.04
    },
    {
     "el": "C",
     "x": -2.366,
     "y": 0.175,
     "z": -1.617
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     1,
     3,
     1
    ],
    [
     3,
     4,
     1
    ],
    [
     4,
     5,
     2
    ],
    [
     5,
     6,
     2
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     2
    ],
    [
     9,
     10,
     1
    ],
    [
     10,
     11,
     1
    ],
    [
     11,
     12,
     1
    ],
    [
     12,
     13,
     1
    ],
    [
     13,
     14,
     1
    ],
    [
     14,
     15,
     1
    ],
    [
     15,
     16,
     2
    ],
    [
     16,
     17,
     2
    ],
    [
     17,
     18,
     2
    ],
    [
     18,
     19,
     2
    ],
    [
     19,
     20,
     1
    ],
    [
     20,
     21,
     2
    ],
    [
     20,
     22,
     1
    ],
    [
     22,
     23,
     1
    ],
    [
     23,
     24,
     1
    ],
    [
     24,
     25,
     1
    ],
    [
     25,
     26,
     1
    ],
    [
     26,
     27,
     1
    ],
    [
     19,
     28,
     2
    ],
    [
     13,
     29,
     1
    ],
    [
     29,
     30,
     1
    ],
    [
     9,
     4,
     2
    ],
    [
     30,
     10,
     1
    ],
    [
     28,
     15,
     2
    ],
    [
     27,
     22,
     1
    ]
   ]
  },
  "DRLFMBDRBRZALE-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 4.408,
     "y": 2.701,
     "z": -0.739
    },
    {
     "el": "O",
     "x": 3.087,
     "y": 2.388,
     "z": -0.316
    },
    {
     "el": "C",
     "x": 2.78,
     "y": 1.061,
     "z": -0.173
    },
    {
     "el": "C",
     "x": 3.649,
     "y": -0.007,
     "z": -0.388
    },
    {
     "el": "C",
     "x": 3.228,
     "y": -1.332,
     "z": -0.21
    },
    {
     "el": "C",
     "x": 1.906,
     "y": -1.549,
     "z": 0.19
    },
    {
     "el": "N",
     "x": 1.233,
     "y": -2.723,
     "z": 0.434
    },
    {
     "el": "C",
     "x": -0.058,
     "y": -2.46,
     "z": 0.806
    },
    {
     "el": "C",
     "x": -0.24,
     "y": -1.09,
     "z": 0.805
    },
    {
     "el": "C",
     "x": -1.502,
     "y": -0.364,
     "z": 1.143
    },
    {
     "el": "C",
     "x": -2.344,
     "y": -0.05,
     "z": -0.093
    },
    {
     "el": "N",
     "x": -3.535,
     "y": 0.713,
     "z": 0.246
    },
    {
     "el": "C",
     "x": -4.632,
     "y": 0.714,
     "z": -0.588
    },
    {
     "el": "C",
     "x": -5.712,
     "y": 1.678,
     "z": -0.175
    },
    {
     "el": "O",
     "x": -4.736,
     "y": 0.009,
     "z": -1.586
    },
    {
     "el": "C",
     "x": 1.008,
     "y": -0.506,
     "z": 0.415
    },
    {
     "el": "C",
     "x": 1.459,
     "y": 0.817,
     "z": 0.229
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     2
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     2
    ],
    [
     5,
     6,
     2
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     1
    ],
    [
     9,
     10,
     1
    ],
    [
     10,
     11,
     1
    ],
    [
     11,
     12,
     1
    ],
    [
     12,
     13,
     1
    ],
    [
     12,
     14,
     2
    ],
    [
     8,
     15,
     2
    ],
    [
     15,
     16,
     2
    ],
    [
     16,
     2,
     2
    ],
    [
     15,
     5,
     2
    ]
   ]
  },
  "LXNHXLLTXMVWPM-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 3.234,
     "y": 0.308,
     "z": 0.665
    },
    {
     "el": "C",
     "x": 1.863,
     "y": -0.099,
     "z": 0.211
    },
    {
     "el": "N",
     "x": 1.756,
     "y": -1.305,
     "z": -0.396
    },
    {
     "el": "C",
     "x": 0.528,
     "y": -1.679,
     "z": -0.807
    },
    {
     "el": "C",
     "x": -0.629,
     "y": -0.918,
     "z": -0.643
    },
    {
     "el": "C",
     "x": -1.936,
     "y": -1.467,
     "z": -1.142
    },
    {
     "el": "O",
     "x": -2.864,
     "y": -1.589,
     "z": -0.073
    },
    {
     "el": "C",
     "x": -0.512,
     "y": 0.346,
     "z": -0.02
    },
    {
     "el": "C",
     "x": -1.751,
     "y": 1.186,
     "z": 0.204
    },
    {
     "el": "O",
     "x": -1.429,
     "y": 2.532,
     "z": 0.562
    },
    {
     "el": "C",
     "x": 0.765,
     "y": 0.741,
     "z": 0.411
    },
    {
     "el": "O",
     "x": 0.976,
     "y": 1.945,
     "z": 1.028
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     2
    ],
    [
     2,
     3,
     2
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     1
    ],
    [
     4,
     7,
     2
    ],
    [
     7,
     8,
     1
    ],
    [
     8,
     9,
     1
    ],
    [
     7,
     10,
     2
    ],
    [
     10,
     11,
     1
    ],
    [
     10,
     1,
     2
    ]
   ]
  },
  "FBOZXECLQNJBKD-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 2.996,
     "y": -2.193,
     "z": -2.333
    },
    {
     "el": "N",
     "x": 2.289,
     "y": -0.909,
     "z": -2.342
    },
    {
     "el": "C",
     "x": 3.134,
     "y": 0.271,
     "z": -2.064
    },
    {
     "el": "C",
     "x": 3.697,
     "y": 0.281,
     "z": -0.658
    },
    {
     "el": "C",
     "x": 2.939,
     "y": 0.715,
     "z": 0.414
    },
    {
     "el": "N",
     "x": 3.405,
     "y": 0.729,
     "z": 1.687
    },
    {
     "el": "C",
     "x": 4.642,
     "y": 0.273,
     "z": 1.91
    },
    {
     "el": "N",
     "x": 5.082,
     "y": 0.289,
     "z": 3.164
    },
    {
     "el": "C",
     "x": 6.305,
     "y": -0.17,
     "z": 3.396
    },
    {
     "el": "N",
     "x": 6.756,
     "y": -0.152,
     "z": 4.696
    },
    {
     "el": "N",
     "x": 7.142,
     "y": -0.611,
     "z": 2.461
    },
    {
     "el": "C",
     "x": 6.681,
     "y": -0.615,
     "z": 1.201
    },
    {
     "el": "N",
     "x": 7.556,
     "y": -1.159,
     "z": 0.245
    },
    {
     "el": "C",
     "x": 5.411,
     "y": -0.182,
     "z": 0.833
    },
    {
     "el": "N",
     "x": 4.958,
     "y": -0.171,
     "z": -0.46
    },
    {
     "el": "C",
     "x": 0.964,
     "y": -0.866,
     "z": -1.902
    },
    {
     "el": "C",
     "x": 0.39,
     "y": -1.869,
     "z": -1.107
    },
    {
     "el": "C",
     "x": -0.943,
     "y": -1.797,
     "z": -0.681
    },
    {
     "el": "C",
     "x": -1.75,
     "y": -0.723,
     "z": -1.061
    },
    {
     "el": "C",
     "x": -3.16,
     "y": -0.693,
     "z": -0.587
    },
    {
     "el": "O",
     "x": -3.486,
     "y": -1.291,
     "z": 0.432
    },
    {
     "el": "N",
     "x": -4.058,
     "y": 0.006,
     "z": -1.36
    },
    {
     "el": "C",
     "x": -5.48,
     "y": 0.072,
     "z": -1.014
    },
    {
     "el": "C",
     "x": -5.73,
     "y": 1.18,
     "z": 0.013
    },
    {
     "el": "C",
     "x": -7.055,
     "y": 1.005,
     "z": 0.756
    },
    {
     "el": "C",
     "x": -7.232,
     "y": 2.066,
     "z": 1.808
    },
    {
     "el": "O",
     "x": -6.625,
     "y": 3.118,
     "z": 1.906
    },
    {
     "el": "O",
     "x": -8.214,
     "y": 1.756,
     "z": 2.677
    },
    {
     "el": "C",
     "x": -6.239,
     "y": 0.335,
     "z": -2.314
    },
    {
     "el": "O",
     "x": -5.76,
     "y": 0.789,
     "z": -3.344
    },
    {
     "el": "O",
     "x": -7.546,
     "y": 0.018,
     "z": -2.251
    },
    {
     "el": "C",
     "x": -1.203,
     "y": 0.289,
     "z": -1.852
    },
    {
     "el": "C",
     "x": 0.133,
     "y": 0.208,
     "z": -2.268
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     1
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     2
    ],
    [
     5,
     6,
     2
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     1
    ],
    [
     8,
     10,
     2
    ],
    [
     10,
     11,
     2
    ],
    [
     11,
     12,
     1
    ],
    [
     11,
     13,
     2
    ],
    [
     13,
     14,
     2
    ],
    [
     1,
     15,
     1
    ],
    [
     15,
     16,
     2
    ],
    [
     16,
     17,
     2
    ],
    [
     17,
     18,
     2
    ],
    [
     18,
     19,
     1
    ],
    [
     19,
     20,
     2
    ],
    [
     19,
     21,
     1
    ],
    [
     21,
     22,
     1
    ],
    [
     22,
     23,
     1
    ],
    [
     23,
     24,
     1
    ],
    [
     24,
     25,
     1
    ],
    [
     25,
     26,
     2
    ],
    [
     25,
     27,
     1
    ],
    [
     22,
     28,
     1
    ],
    [
     28,
     29,
     2
    ],
    [
     28,
     30,
     1
    ],
    [
     18,
     31,
     2
    ],
    [
     31,
     32,
     2
    ],
    [
     14,
     3,
     2
    ],
    [
     32,
     15,
     2
    ],
    [
     13,
     6,
     2
    ]
   ]
  },
  "DDLIGBOFAVUZHB-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": -3.749,
     "y": -1.302,
     "z": -1.71
    },
    {
     "el": "C",
     "x": -3.158,
     "y": 0.059,
     "z": -1.617
    },
    {
     "el": "N",
     "x": -3.461,
     "y": 1.035,
     "z": -2.454
    },
    {
     "el": "C",
     "x": -2.61,
     "y": 2.058,
     "z": -2.16
    },
    {
     "el": "C",
     "x": -1.789,
     "y": 1.724,
     "z": -1.11
    },
    {
     "el": "N",
     "x": -2.152,
     "y": 0.447,
     "z": -0.735
    },
    {
     "el": "C",
     "x": -1.604,
     "y": -0.257,
     "z": 0.374
    },
    {
     "el": "C",
     "x": -2.439,
     "y": -1.087,
     "z": 1.14
    },
    {
     "el": "C",
     "x": -1.942,
     "y": -1.748,
     "z": 2.266
    },
    {
     "el": "C",
     "x": -0.614,
     "y": -1.576,
     "z": 2.64
    },
    {
     "el": "Cl",
     "x": -0.008,
     "y": -2.383,
     "z": 4.032
    },
    {
     "el": "C",
     "x": 0.227,
     "y": -0.753,
     "z": 1.895
    },
    {
     "el": "C",
     "x": -0.256,
     "y": -0.092,
     "z": 0.752
    },
    {
     "el": "C",
     "x": 0.737,
     "y": 0.692,
     "z": -0.053
    },
    {
     "el": "C",
     "x": 2.065,
     "y": 0.074,
     "z": -0.29
    },
    {
     "el": "C",
     "x": 2.154,
     "y": -1.141,
     "z": -0.979
    },
    {
     "el": "C",
     "x": 3.407,
     "y": -1.715,
     "z": -1.205
    },
    {
     "el": "C",
     "x": 4.563,
     "y": -1.078,
     "z": -0.748
    },
    {
     "el": "C",
     "x": 4.47,
     "y": 0.135,
     "z": -0.063
    },
    {
     "el": "C",
     "x": 3.222,
     "y": 0.708,
     "z": 0.161
    },
    {
     "el": "F",
     "x": 3.154,
     "y": 1.852,
     "z": 0.858
    },
    {
     "el": "N",
     "x": 0.532,
     "y": 1.847,
     "z": -0.586
    },
    {
     "el": "C",
     "x": -0.751,
     "y": 2.501,
     "z": -0.407
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     2
    ],
    [
     2,
     3,
     2
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     2
    ],
    [
     5,
     6,
     1
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     2
    ],
    [
     9,
     10,
     1
    ],
    [
     9,
     11,
     2
    ],
    [
     11,
     12,
     2
    ],
    [
     12,
     13,
     1
    ],
    [
     13,
     14,
     1
    ],
    [
     14,
     15,
     2
    ],
    [
     15,
     16,
     2
    ],
    [
     16,
     17,
     2
    ],
    [
     17,
     18,
     2
    ],
    [
     18,
     19,
     2
    ],
    [
     19,
     20,
     1
    ],
    [
     13,
     21,
     2
    ],
    [
     21,
     22,
     1
    ],
    [
     5,
     1,
     2
    ],
    [
     12,
     6,
     2
    ],
    [
     19,
     14,
     2
    ],
    [
     22,
     4,
     1
    ]
   ]
  },
  "XXVLKDRPHSFIIB-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 5.59,
     "y": 1.356,
     "z": -0.782
    },
    {
     "el": "N",
     "x": 5.18,
     "y": -0.021,
     "z": -1.047
    },
    {
     "el": "C",
     "x": 5.94,
     "y": -0.963,
     "z": -0.23
    },
    {
     "el": "C",
     "x": 3.725,
     "y": -0.211,
     "z": -0.924
    },
    {
     "el": "C",
     "x": 3.088,
     "y": 0.02,
     "z": 0.463
    },
    {
     "el": "N",
     "x": 1.641,
     "y": -0.201,
     "z": 0.435
    },
    {
     "el": "C",
     "x": 1.186,
     "y": -1.503,
     "z": 0.637
    },
    {
     "el": "O",
     "x": 1.926,
     "y": -2.462,
     "z": 0.837
    },
    {
     "el": "C",
     "x": -0.279,
     "y": -1.716,
     "z": 0.589
    },
    {
     "el": "C",
     "x": -0.797,
     "y": -2.994,
     "z": 0.834
    },
    {
     "el": "C",
     "x": -2.172,
     "y": -3.207,
     "z": 0.794
    },
    {
     "el": "C",
     "x": -3.032,
     "y": -2.147,
     "z": 0.508
    },
    {
     "el": "C",
     "x": -2.528,
     "y": -0.862,
     "z": 0.257
    },
    {
     "el": "C",
     "x": -3.389,
     "y": 0.207,
     "z": -0.037
    },
    {
     "el": "C",
     "x": -2.868,
     "y": 1.483,
     "z": -0.289
    },
    {
     "el": "N",
     "x": -3.781,
     "y": 2.593,
     "z": -0.594
    },
    {
     "el": "O",
     "x": -4.993,
     "y": 2.342,
     "z": -0.643
    },
    {
     "el": "O",
     "x": -3.285,
     "y": 3.711,
     "z": -0.783
    },
    {
     "el": "C",
     "x": -1.49,
     "y": 1.708,
     "z": -0.251
    },
    {
     "el": "C",
     "x": -0.628,
     "y": 0.641,
     "z": 0.044
    },
    {
     "el": "C",
     "x": -1.129,
     "y": -0.642,
     "z": 0.299
    },
    {
     "el": "C",
     "x": 0.833,
     "y": 0.878,
     "z": 0.084
    },
    {
     "el": "O",
     "x": 1.263,
     "y": 1.992,
     "z": -0.2
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     1,
     3,
     1
    ],
    [
     3,
     4,
     1
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     1
    ],
    [
     6,
     7,
     2
    ],
    [
     6,
     8,
     1
    ],
    [
     8,
     9,
     2
    ],
    [
     9,
     10,
     2
    ],
    [
     10,
     11,
     2
    ],
    [
     11,
     12,
     2
    ],
    [
     12,
     13,
     2
    ],
    [
     13,
     14,
     2
    ],
    [
     14,
     15,
     1
    ],
    [
     15,
     16,
     2
    ],
    [
     15,
     17,
     1
    ],
    [
     14,
     18,
     2
    ],
    [
     18,
     19,
     2
    ],
    [
     19,
     20,
     2
    ],
    [
     19,
     21,
     1
    ],
    [
     21,
     22,
     2
    ],
    [
     21,
     5,
     1
    ],
    [
     20,
     8,
     2
    ],
    [
     20,
     12,
     2
    ]
   ]
  },
  "YHXISWVBGDMDLQ-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "O",
     "x": 0.875,
     "y": -0.993,
     "z": -1.661
    },
    {
     "el": "C",
     "x": 1.142,
     "y": -0.713,
     "z": -0.499
    },
    {
     "el": "N",
     "x": 0.241,
     "y": -0.829,
     "z": 0.539
    },
    {
     "el": "C",
     "x": -1.121,
     "y": -1.286,
     "z": 0.313
    },
    {
     "el": "C",
     "x": -2.017,
     "y": -0.191,
     "z": -0.302
    },
    {
     "el": "N",
     "x": -3.428,
     "y": -0.59,
     "z": -0.449
    },
    {
     "el": "C",
     "x": -4.196,
     "y": 0.404,
     "z": -1.233
    },
    {
     "el": "C",
     "x": -5.001,
     "y": 1.38,
     "z": -0.361
    },
    {
     "el": "O",
     "x": -5.953,
     "y": 0.729,
     "z": 0.492
    },
    {
     "el": "C",
     "x": -5.601,
     "y": -0.628,
     "z": 0.795
    },
    {
     "el": "C",
     "x": -4.08,
     "y": -0.837,
     "z": 0.856
    },
    {
     "el": "C",
     "x": 2.486,
     "y": -0.173,
     "z": -0.152
    },
    {
     "el": "C",
     "x": 3.055,
     "y": -0.352,
     "z": 1.117
    },
    {
     "el": "C",
     "x": 4.322,
     "y": 0.171,
     "z": 1.394
    },
    {
     "el": "C",
     "x": 5.022,
     "y": 0.863,
     "z": 0.405
    },
    {
     "el": "Cl",
     "x": 6.579,
     "y": 1.504,
     "z": 0.752
    },
    {
     "el": "C",
     "x": 4.47,
     "y": 1.031,
     "z": -0.864
    },
    {
     "el": "C",
     "x": 3.204,
     "y": 0.509,
     "z": -1.143
    }
   ],
   "bonds": [
    [
     0,
     1,
     2
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     1
    ],
    [
     3,
     4,
     1
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     1
    ],
    [
     6,
     7,
     1
    ],
    [
     7,
     8,
     1
    ],
    [
     8,
     9,
     1
    ],
    [
     9,
     10,
     1
    ],
    [
     1,
     11,
     1
    ],
    [
     11,
     12,
     2
    ],
    [
     12,
     13,
     2
    ],
    [
     13,
     14,
     2
    ],
    [
     14,
     15,
     1
    ],
    [
     14,
     16,
     2
    ],
    [
     16,
     17,
     2
    ],
    [
     10,
     5,
     1
    ],
    [
     17,
     11,
     2
    ]
   ]
  },
  "WPNJAUFVNXKLIM-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 0.897,
     "y": -2.742,
     "z": 1.116
    },
    {
     "el": "O",
     "x": 0.345,
     "y": -1.95,
     "z": 0.071
    },
    {
     "el": "C",
     "x": 0.98,
     "y": -0.726,
     "z": -0.056
    },
    {
     "el": "N",
     "x": 2.285,
     "y": -0.656,
     "z": 0.296
    },
    {
     "el": "C",
     "x": 2.917,
     "y": 0.502,
     "z": 0.051
    },
    {
     "el": "C",
     "x": 4.347,
     "y": 0.616,
     "z": 0.478
    },
    {
     "el": "N",
     "x": 2.35,
     "y": 1.571,
     "z": -0.52
    },
    {
     "el": "C",
     "x": 1.052,
     "y": 1.43,
     "z": -0.853
    },
    {
     "el": "Cl",
     "x": 0.396,
     "y": 2.847,
     "z": -1.592
    },
    {
     "el": "C",
     "x": 0.275,
     "y": 0.301,
     "z": -0.663
    },
    {
     "el": "N",
     "x": -1.092,
     "y": 0.247,
     "z": -0.999
    },
    {
     "el": "C",
     "x": -2.047,
     "y": -0.037,
     "z": -0.072
    },
    {
     "el": "N",
     "x": -1.909,
     "y": -0.294,
     "z": 1.196
    },
    {
     "el": "C",
     "x": -3.299,
     "y": -0.489,
     "z": 1.686
    },
    {
     "el": "C",
     "x": -4.181,
     "y": -0.593,
     "z": 0.44
    },
    {
     "el": "N",
     "x": -3.316,
     "y": -0.028,
     "z": -0.577
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     2
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     1
    ],
    [
     4,
     6,
     2
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     1
    ],
    [
     7,
     9,
     2
    ],
    [
     9,
     10,
     1
    ],
    [
     10,
     11,
     1
    ],
    [
     11,
     12,
     2
    ],
    [
     12,
     13,
     1
    ],
    [
     13,
     14,
     1
    ],
    [
     14,
     15,
     1
    ],
    [
     9,
     2,
     2
    ],
    [
     15,
     11,
     1
    ]
   ]
  },
  "RGPDEAGGEXEMMM-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": -4.12,
     "y": -0.965,
     "z": 1.048
    },
    {
     "el": "N",
     "x": -2.794,
     "y": -0.988,
     "z": 0.434
    },
    {
     "el": "C",
     "x": -2.458,
     "y": -2.34,
     "z": -0.047
    },
    {
     "el": "C",
     "x": -0.951,
     "y": -2.568,
     "z": -0.292
    },
    {
     "el": "O",
     "x": -0.294,
     "y": -1.427,
     "z": -0.849
    },
    {
     "el": "C",
     "x": 0.162,
     "y": -0.514,
     "z": 0.168
    },
    {
     "el": "C",
     "x": 1.683,
     "y": -0.646,
     "z": 0.194
    },
    {
     "el": "C",
     "x": 2.436,
     "y": -0.591,
     "z": -0.991
    },
    {
     "el": "C",
     "x": 3.826,
     "y": -0.701,
     "z": -0.958
    },
    {
     "el": "C",
     "x": 4.484,
     "y": -0.866,
     "z": 0.259
    },
    {
     "el": "C",
     "x": 3.752,
     "y": -0.922,
     "z": 1.444
    },
    {
     "el": "C",
     "x": 2.36,
     "y": -0.813,
     "z": 1.414
    },
    {
     "el": "C",
     "x": -0.383,
     "y": 0.901,
     "z": -0.066
    },
    {
     "el": "C",
     "x": 0.432,
     "y": 2.032,
     "z": 0.156
    },
    {
     "el": "C",
     "x": -0.062,
     "y": 3.331,
     "z": 0.02
    },
    {
     "el": "C",
     "x": -1.39,
     "y": 3.535,
     "z": -0.326
    },
    {
     "el": "C",
     "x": -2.224,
     "y": 2.439,
     "z": -0.532
    },
    {
     "el": "C",
     "x": -1.745,
     "y": 1.119,
     "z": -0.398
    },
    {
     "el": "C",
     "x": -2.713,
     "y": -0.016,
     "z": -0.677
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     1
    ],
    [
     3,
     4,
     1
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     1
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     2
    ],
    [
     9,
     10,
     2
    ],
    [
     10,
     11,
     2
    ],
    [
     5,
     12,
     1
    ],
    [
     12,
     13,
     2
    ],
    [
     13,
     14,
     2
    ],
    [
     14,
     15,
     2
    ],
    [
     15,
     16,
     2
    ],
    [
     16,
     17,
     2
    ],
    [
     17,
     18,
     1
    ],
    [
     18,
     1,
     1
    ],
    [
     11,
     6,
     2
    ],
    [
     17,
     12,
     2
    ]
   ]
  },
  "ZBBHBTPTTSWHBA-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": -6.08,
     "y": 1.905,
     "z": 1.409
    },
    {
     "el": "O",
     "x": -4.995,
     "y": 2.096,
     "z": 0.502
    },
    {
     "el": "C",
     "x": -3.783,
     "y": 1.774,
     "z": 1.02
    },
    {
     "el": "O",
     "x": -3.571,
     "y": 1.345,
     "z": 2.144
    },
    {
     "el": "C",
     "x": -2.728,
     "y": 1.92,
     "z": -0.005
    },
    {
     "el": "C",
     "x": -2.557,
     "y": 3.031,
     "z": -0.758
    },
    {
     "el": "C",
     "x": -3.39,
     "y": 4.282,
     "z": -0.645
    },
    {
     "el": "N",
     "x": -1.519,
     "y": 3.078,
     "z": -1.677
    },
    {
     "el": "C",
     "x": -0.551,
     "y": 2.095,
     "z": -1.822
    },
    {
     "el": "C",
     "x": 0.573,
     "y": 2.412,
     "z": -2.776
    },
    {
     "el": "C",
     "x": -0.642,
     "y": 0.957,
     "z": -1.096
    },
    {
     "el": "C",
     "x": 0.357,
     "y": -0.126,
     "z": -1.236
    },
    {
     "el": "O",
     "x": 0.767,
     "y": -0.546,
     "z": -2.307
    },
    {
     "el": "O",
     "x": 0.712,
     "y": -0.558,
     "z": -0.002
    },
    {
     "el": "C",
     "x": 1.78,
     "y": -1.518,
     "z": 0.053
    },
    {
     "el": "C",
     "x": 3.05,
     "y": -0.844,
     "z": 0.604
    },
    {
     "el": "N",
     "x": 3.578,
     "y": 0.238,
     "z": -0.246
    },
    {
     "el": "C",
     "x": 4.165,
     "y": -0.265,
     "z": -1.486
    },
    {
     "el": "C",
     "x": 4.487,
     "y": 1.143,
     "z": 0.48
    },
    {
     "el": "C",
     "x": 5.768,
     "y": 0.541,
     "z": 1.022
    },
    {
     "el": "C",
     "x": 5.815,
     "y": 0.006,
     "z": 2.318
    },
    {
     "el": "C",
     "x": 6.995,
     "y": -0.548,
     "z": 2.817
    },
    {
     "el": "C",
     "x": 8.143,
     "y": -0.57,
     "z": 2.028
    },
    {
     "el": "C",
     "x": 8.113,
     "y": -0.036,
     "z": 0.742
    },
    {
     "el": "C",
     "x": 6.934,
     "y": 0.518,
     "z": 0.242
    },
    {
     "el": "C",
     "x": -1.793,
     "y": 0.722,
     "z": -0.125
    },
    {
     "el": "C",
     "x": -2.569,
     "y": -0.55,
     "z": -0.489
    },
    {
     "el": "C",
     "x": -3.261,
     "y": -0.656,
     "z": -1.71
    },
    {
     "el": "C",
     "x": -3.965,
     "y": -1.818,
     "z": -2.036
    },
    {
     "el": "C",
     "x": -3.988,
     "y": -2.894,
     "z": -1.15
    },
    {
     "el": "C",
     "x": -3.301,
     "y": -2.8,
     "z": 0.066
    },
    {
     "el": "N",
     "x": -3.314,
     "y": -3.935,
     "z": 0.995
    },
    {
     "el": "O",
     "x": -2.524,
     "y": -3.907,
     "z": 1.951
    },
    {
     "el": "O",
     "x": -4.109,
     "y": -4.858,
     "z": 0.767
    },
    {
     "el": "C",
     "x": -2.596,
     "y": -1.636,
     "z": 0.402
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     2
    ],
    [
     2,
     4,
     1
    ],
    [
     4,
     5,
     2
    ],
    [
     5,
     6,
     1
    ],
    [
     5,
     7,
     1
    ],
    [
     7,
     8,
     1
    ],
    [
     8,
     9,
     1
    ],
    [
     8,
     10,
     2
    ],
    [
     10,
     11,
     1
    ],
    [
     11,
     12,
     2
    ],
    [
     11,
     13,
     1
    ],
    [
     13,
     14,
     1
    ],
    [
     14,
     15,
     1
    ],
    [
     15,
     16,
     1
    ],
    [
     16,
     17,
     1
    ],
    [
     16,
     18,
     1
    ],
    [
     18,
     19,
     1
    ],
    [
     19,
     20,
     2
    ],
    [
     20,
     21,
     2
    ],
    [
     21,
     22,
     2
    ],
    [
     22,
     23,
     2
    ],
    [
     23,
     24,
     2
    ],
    [
     10,
     25,
     1
    ],
    [
     25,
     26,
     1
    ],
    [
     26,
     27,
     2
    ],
    [
     27,
     28,
     2
    ],
    [
     28,
     29,
     2
    ],
    [
     29,
     30,
     2
    ],
    [
     30,
     31,
     1
    ],
    [
     31,
     32,
     2
    ],
    [
     31,
     33,
     1
    ],
    [
     30,
     34,
     2
    ],
    [
     25,
     4,
     1
    ],
    [
     34,
     26,
     2
    ],
    [
     24,
     19,
     2
    ]
   ]
  },
  "LBHIOVVIQHSOQN-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "O",
     "x": -0.744,
     "y": -1.137,
     "z": 2.333
    },
    {
     "el": "C",
     "x": -0.722,
     "y": -0.6,
     "z": 1.232
    },
    {
     "el": "N",
     "x": 0.449,
     "y": -0.289,
     "z": 0.566
    },
    {
     "el": "C",
     "x": 1.732,
     "y": -0.723,
     "z": 1.1
    },
    {
     "el": "C",
     "x": 2.883,
     "y": 0.144,
     "z": 0.596
    },
    {
     "el": "O",
     "x": 2.971,
     "y": -0.012,
     "z": -0.82
    },
    {
     "el": "N",
     "x": 4.012,
     "y": 0.761,
     "z": -1.385
    },
    {
     "el": "O",
     "x": 4.067,
     "y": 0.656,
     "z": -2.609
    },
    {
     "el": "O",
     "x": 4.705,
     "y": 1.425,
     "z": -0.614
    },
    {
     "el": "C",
     "x": -1.99,
     "y": -0.282,
     "z": 0.534
    },
    {
     "el": "C",
     "x": -2.097,
     "y": 0.686,
     "z": -0.469
    },
    {
     "el": "C",
     "x": -3.335,
     "y": 0.916,
     "z": -1.067
    },
    {
     "el": "C",
     "x": -4.425,
     "y": 0.174,
     "z": -0.638
    },
    {
     "el": "N",
     "x": -4.359,
     "y": -0.759,
     "z": 0.335
    },
    {
     "el": "C",
     "x": -3.145,
     "y": -0.961,
     "z": 0.906
    }
   ],
   "bonds": [
    [
     0,
     1,
     2
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     1
    ],
    [
     3,
     4,
     1
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     1
    ],
    [
     6,
     7,
     2
    ],
    [
     6,
     8,
     1
    ],
    [
     1,
     9,
     1
    ],
    [
     9,
     10,
     2
    ],
    [
     10,
     11,
     2
    ],
    [
     11,
     12,
     2
    ],
    [
     12,
     13,
     2
    ],
    [
     13,
     14,
     2
    ],
    [
     14,
     9,
     2
    ]
   ]
  },
  "HYIMSNHJOBLJNT-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": -4.571,
     "y": 0.709,
     "z": -0.591
    },
    {
     "el": "O",
     "x": -3.387,
     "y": -0.088,
     "z": -0.595
    },
    {
     "el": "C",
     "x": -2.372,
     "y": 0.436,
     "z": -1.323
    },
    {
     "el": "O",
     "x": -2.394,
     "y": 1.493,
     "z": -1.936
    },
    {
     "el": "C",
     "x": -1.161,
     "y": -0.404,
     "z": -1.204
    },
    {
     "el": "C",
     "x": -1.145,
     "y": -1.738,
     "z": -1.42
    },
    {
     "el": "C",
     "x": -2.346,
     "y": -2.561,
     "z": -1.809
    },
    {
     "el": "N",
     "x": 0.055,
     "y": -2.427,
     "z": -1.329
    },
    {
     "el": "C",
     "x": 1.295,
     "y": -1.837,
     "z": -1.139
    },
    {
     "el": "C",
     "x": 2.484,
     "y": -2.756,
     "z": -1.254
    },
    {
     "el": "C",
     "x": 1.368,
     "y": -0.506,
     "z": -0.913
    },
    {
     "el": "C",
     "x": 2.637,
     "y": 0.234,
     "z": -0.747
    },
    {
     "el": "O",
     "x": 2.881,
     "y": 1.281,
     "z": -1.329
    },
    {
     "el": "O",
     "x": 3.416,
     "y": -0.362,
     "z": 0.187
    },
    {
     "el": "C",
     "x": 4.628,
     "y": 0.338,
     "z": 0.467
    },
    {
     "el": "C",
     "x": 0.114,
     "y": 0.358,
     "z": -0.866
    },
    {
     "el": "C",
     "x": -0.007,
     "y": 1.131,
     "z": 0.454
    },
    {
     "el": "C",
     "x": 0.056,
     "y": 2.538,
     "z": 0.401
    },
    {
     "el": "C",
     "x": -0.046,
     "y": 3.317,
     "z": 1.558
    },
    {
     "el": "C",
     "x": -0.213,
     "y": 2.714,
     "z": 2.803
    },
    {
     "el": "C",
     "x": -0.279,
     "y": 1.327,
     "z": 2.894
    },
    {
     "el": "C",
     "x": -0.176,
     "y": 0.553,
     "z": 1.728
    },
    {
     "el": "N",
     "x": -0.256,
     "y": -0.883,
     "z": 1.916
    },
    {
     "el": "O",
     "x": -1.385,
     "y": -1.389,
     "z": 1.899
    },
    {
     "el": "O",
     "x": 0.804,
     "y": -1.477,
     "z": 2.151
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     2
    ],
    [
     2,
     4,
     1
    ],
    [
     4,
     5,
     2
    ],
    [
     5,
     6,
     1
    ],
    [
     5,
     7,
     1
    ],
    [
     7,
     8,
     1
    ],
    [
     8,
     9,
     1
    ],
    [
     8,
     10,
     2
    ],
    [
     10,
     11,
     1
    ],
    [
     11,
     12,
     2
    ],
    [
     11,
     13,
     1
    ],
    [
     13,
     14,
     1
    ],
    [
     10,
     15,
     1
    ],
    [
     15,
     16,
     1
    ],
    [
     16,
     17,
     2
    ],
    [
     17,
     18,
     2
    ],
    [
     18,
     19,
     2
    ],
    [
     19,
     20,
     2
    ],
    [
     20,
     21,
     2
    ],
    [
     21,
     22,
     1
    ],
    [
     22,
     23,
     2
    ],
    [
     22,
     24,
     1
    ],
    [
     15,
     4,
     1
    ],
    [
     21,
     16,
     2
    ]
   ]
  },
  "UIAGMCDKSXEBJQ-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 5.73,
     "y": 2.08,
     "z": -1.783
    },
    {
     "el": "O",
     "x": 4.313,
     "y": 2.17,
     "z": -1.824
    },
    {
     "el": "C",
     "x": 3.7,
     "y": 1.135,
     "z": -2.6
    },
    {
     "el": "C",
     "x": 3.582,
     "y": -0.179,
     "z": -1.827
    },
    {
     "el": "O",
     "x": 2.685,
     "y": 0.013,
     "z": -0.722
    },
    {
     "el": "C",
     "x": 2.498,
     "y": -1.084,
     "z": 0.049
    },
    {
     "el": "O",
     "x": 3.032,
     "y": -2.171,
     "z": -0.115
    },
    {
     "el": "C",
     "x": 1.526,
     "y": -0.772,
     "z": 1.124
    },
    {
     "el": "C",
     "x": 1.683,
     "y": -1.247,
     "z": 2.381
    },
    {
     "el": "C",
     "x": 2.859,
     "y": -2.069,
     "z": 2.844
    },
    {
     "el": "N",
     "x": 0.735,
     "y": -0.949,
     "z": 3.35
    },
    {
     "el": "C",
     "x": -0.353,
     "y": -0.112,
     "z": 3.156
    },
    {
     "el": "C",
     "x": -1.163,
     "y": 0.209,
     "z": 4.385
    },
    {
     "el": "C",
     "x": -0.593,
     "y": 0.389,
     "z": 1.924
    },
    {
     "el": "C",
     "x": -1.716,
     "y": 1.299,
     "z": 1.612
    },
    {
     "el": "O",
     "x": -1.585,
     "y": 2.334,
     "z": 0.978
    },
    {
     "el": "O",
     "x": -2.883,
     "y": 0.762,
     "z": 2.048
    },
    {
     "el": "C",
     "x": -4.075,
     "y": 1.501,
     "z": 1.728
    },
    {
     "el": "C",
     "x": -4.305,
     "y": 2.578,
     "z": 2.782
    },
    {
     "el": "C",
     "x": -5.228,
     "y": 0.505,
     "z": 1.711
    },
    {
     "el": "C",
     "x": 0.315,
     "y": 0.076,
     "z": 0.741
    },
    {
     "el": "C",
     "x": -0.472,
     "y": -0.579,
     "z": -0.402
    },
    {
     "el": "C",
     "x": -1.152,
     "y": -1.796,
     "z": -0.215
    },
    {
     "el": "C",
     "x": -1.861,
     "y": -2.389,
     "z": -1.263
    },
    {
     "el": "C",
     "x": -1.895,
     "y": -1.783,
     "z": -2.517
    },
    {
     "el": "C",
     "x": -1.213,
     "y": -0.577,
     "z": -2.714
    },
    {
     "el": "N",
     "x": -1.219,
     "y": 0.048,
     "z": -4.039
    },
    {
     "el": "O",
     "x": -0.334,
     "y": 0.881,
     "z": -4.285
    },
    {
     "el": "O",
     "x": -2.099,
     "y": -0.304,
     "z": -4.838
    },
    {
     "el": "C",
     "x": -0.51,
     "y": 0.032,
     "z": -1.666
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     1
    ],
    [
     3,
     4,
     1
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     2
    ],
    [
     5,
     7,
     1
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     1
    ],
    [
     8,
     10,
     1
    ],
    [
     10,
     11,
     1
    ],
    [
     11,
     12,
     1
    ],
    [
     11,
     13,
     2
    ],
    [
     13,
     14,
     1
    ],
    [
     14,
     15,
     2
    ],
    [
     14,
     16,
     1
    ],
    [
     16,
     17,
     1
    ],
    [
     17,
     18,
     1
    ],
    [
     17,
     19,
     1
    ],
    [
     13,
     20,
     1
    ],
    [
     20,
     21,
     1
    ],
    [
     21,
     22,
     2
    ],
    [
     22,
     23,
     2
    ],
    [
     23,
     24,
     2
    ],
    [
     24,
     25,
     2
    ],
    [
     25,
     26,
     1
    ],
    [
     26,
     27,
     2
    ],
    [
     26,
     28,
     1
    ],
    [
     25,
     29,
     2
    ],
    [
     20,
     7,
     1
    ],
    [
     29,
     21,
     2
    ]
   ]
  },
  "VKQFCGNPDRICFG-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": -4.146,
     "y": -0.3,
     "z": -2.962
    },
    {
     "el": "O",
     "x": -2.868,
     "y": -0.596,
     "z": -2.399
    },
    {
     "el": "C",
     "x": -2.93,
     "y": -1.22,
     "z": -1.195
    },
    {
     "el": "O",
     "x": -3.952,
     "y": -1.529,
     "z": -0.605
    },
    {
     "el": "C",
     "x": -1.555,
     "y": -1.47,
     "z": -0.702
    },
    {
     "el": "C",
     "x": -1.213,
     "y": -2.645,
     "z": -0.125
    },
    {
     "el": "C",
     "x": -2.149,
     "y": -3.811,
     "z": 0.067
    },
    {
     "el": "N",
     "x": 0.09,
     "y": -2.839,
     "z": 0.308
    },
    {
     "el": "C",
     "x": 1.127,
     "y": -1.938,
     "z": 0.129
    },
    {
     "el": "C",
     "x": 2.497,
     "y": -2.417,
     "z": 0.53
    },
    {
     "el": "C",
     "x": 0.868,
     "y": -0.732,
     "z": -0.42
    },
    {
     "el": "C",
     "x": 1.906,
     "y": 0.283,
     "z": -0.699
    },
    {
     "el": "O",
     "x": 2.027,
     "y": 0.827,
     "z": -1.786
    },
    {
     "el": "O",
     "x": 2.595,
     "y": 0.574,
     "z": 0.431
    },
    {
     "el": "C",
     "x": 3.521,
     "y": 1.668,
     "z": 0.334
    },
    {
     "el": "C",
     "x": 4.914,
     "y": 1.169,
     "z": -0.07
    },
    {
     "el": "C",
     "x": 5.523,
     "y": 0.288,
     "z": 1.023
    },
    {
     "el": "C",
     "x": 5.836,
     "y": 2.35,
     "z": -0.366
    },
    {
     "el": "C",
     "x": -0.538,
     "y": -0.344,
     "z": -0.853
    },
    {
     "el": "C",
     "x": -1.009,
     "y": 0.956,
     "z": -0.188
    },
    {
     "el": "C",
     "x": -1.239,
     "y": 2.074,
     "z": -1.016
    },
    {
     "el": "C",
     "x": -1.673,
     "y": 3.295,
     "z": -0.488
    },
    {
     "el": "C",
     "x": -1.888,
     "y": 3.436,
     "z": 0.881
    },
    {
     "el": "C",
     "x": -1.665,
     "y": 2.356,
     "z": 1.729
    },
    {
     "el": "C",
     "x": -1.229,
     "y": 1.134,
     "z": 1.193
    },
    {
     "el": "N",
     "x": -1.002,
     "y": 0.069,
     "z": 2.152
    },
    {
     "el": "O",
     "x": 0.123,
     "y": 0.009,
     "z": 2.664
    },
    {
     "el": "O",
     "x": -1.969,
     "y": -0.648,
     "z": 2.434
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     2
    ],
    [
     2,
     4,
     1
    ],
    [
     4,
     5,
     2
    ],
    [
     5,
     6,
     1
    ],
    [
     5,
     7,
     1
    ],
    [
     7,
     8,
     1
    ],
    [
     8,
     9,
     1
    ],
    [
     8,
     10,
     2
    ],
    [
     10,
     11,
     1
    ],
    [
     11,
     12,
     2
    ],
    [
     11,
     13,
     1
    ],
    [
     13,
     14,
     1
    ],
    [
     14,
     15,
     1
    ],
    [
     15,
     16,
     1
    ],
    [
     15,
     17,
     1
    ],
    [
     10,
     18,
     1
    ],
    [
     18,
     19,
     1
    ],
    [
     19,
     20,
     2
    ],
    [
     20,
     21,
     2
    ],
    [
     21,
     22,
     2
    ],
    [
     22,
     23,
     2
    ],
    [
     23,
     24,
     2
    ],
    [
     24,
     25,
     1
    ],
    [
     25,
     26,
     2
    ],
    [
     25,
     27,
     1
    ],
    [
     18,
     4,
     1
    ],
    [
     24,
     19,
     2
    ]
   ]
  },
  "KJONHKAYOJNZEC-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "O",
     "x": -0.883,
     "y": -4.517,
     "z": -0.812
    },
    {
     "el": "C",
     "x": -0.788,
     "y": -3.378,
     "z": -0.352
    },
    {
     "el": "C",
     "x": 0.02,
     "y": -3.061,
     "z": 0.894
    },
    {
     "el": "N",
     "x": 1.103,
     "y": -2.137,
     "z": 0.584
    },
    {
     "el": "C",
     "x": 0.83,
     "y": -0.923,
     "z": 0.247
    },
    {
     "el": "C",
     "x": 1.996,
     "y": -0.04,
     "z": -0.076
    },
    {
     "el": "C",
     "x": 3.151,
     "y": -0.126,
     "z": 0.709
    },
    {
     "el": "C",
     "x": 4.248,
     "y": 0.689,
     "z": 0.429
    },
    {
     "el": "C",
     "x": 4.198,
     "y": 1.583,
     "z": -0.642
    },
    {
     "el": "C",
     "x": 3.056,
     "y": 1.656,
     "z": -1.44
    },
    {
     "el": "C",
     "x": 1.956,
     "y": 0.843,
     "z": -1.164
    },
    {
     "el": "C",
     "x": -0.546,
     "y": -0.348,
     "z": 0.147
    },
    {
     "el": "C",
     "x": -0.752,
     "y": 0.962,
     "z": 0.617
    },
    {
     "el": "C",
     "x": -1.974,
     "y": 1.603,
     "z": 0.384
    },
    {
     "el": "N",
     "x": -2.182,
     "y": 2.975,
     "z": 0.865
    },
    {
     "el": "O",
     "x": -3.273,
     "y": 3.509,
     "z": 0.622
    },
    {
     "el": "O",
     "x": -1.254,
     "y": 3.514,
     "z": 1.482
    },
    {
     "el": "C",
     "x": -2.991,
     "y": 0.954,
     "z": -0.322
    },
    {
     "el": "C",
     "x": -2.793,
     "y": -0.357,
     "z": -0.764
    },
    {
     "el": "C",
     "x": -1.592,
     "y": -1.032,
     "z": -0.497
    },
    {
     "el": "N",
     "x": -1.53,
     "y": -2.37,
     "z": -0.912
    }
   ],
   "bonds": [
    [
     0,
     1,
     2
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     1
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     2
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     2
    ],
    [
     9,
     10,
     2
    ],
    [
     4,
     11,
     1
    ],
    [
     11,
     12,
     2
    ],
    [
     12,
     13,
     2
    ],
    [
     13,
     14,
     1
    ],
    [
     14,
     15,
     2
    ],
    [
     14,
     16,
     1
    ],
    [
     13,
     17,
     2
    ],
    [
     17,
     18,
     2
    ],
    [
     18,
     19,
     2
    ],
    [
     19,
     20,
     1
    ],
    [
     20,
     1,
     1
    ],
    [
     10,
     5,
     2
    ],
    [
     19,
     11,
     2
    ]
   ]
  },
  "PVHUJELLJLJGLN-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 4.658,
     "y": -2.061,
     "z": 2.195
    },
    {
     "el": "C",
     "x": 3.904,
     "y": -1.856,
     "z": 0.894
    },
    {
     "el": "O",
     "x": 3.091,
     "y": -0.677,
     "z": 0.974
    },
    {
     "el": "C",
     "x": 1.854,
     "y": -0.853,
     "z": 1.503
    },
    {
     "el": "O",
     "x": 1.379,
     "y": -1.903,
     "z": 1.905
    },
    {
     "el": "C",
     "x": 1.092,
     "y": 0.413,
     "z": 1.448
    },
    {
     "el": "C",
     "x": 1.554,
     "y": 1.589,
     "z": 1.928
    },
    {
     "el": "C",
     "x": 2.885,
     "y": 1.772,
     "z": 2.613
    },
    {
     "el": "N",
     "x": 0.754,
     "y": 2.72,
     "z": 1.85
    },
    {
     "el": "C",
     "x": -0.566,
     "y": 2.718,
     "z": 1.422
    },
    {
     "el": "C",
     "x": -1.318,
     "y": 4.011,
     "z": 1.609
    },
    {
     "el": "C",
     "x": -1.103,
     "y": 1.581,
     "z": 0.924
    },
    {
     "el": "C",
     "x": -2.502,
     "y": 1.466,
     "z": 0.463
    },
    {
     "el": "O",
     "x": -3.243,
     "y": 0.552,
     "z": 0.791
    },
    {
     "el": "O",
     "x": -2.791,
     "y": 2.455,
     "z": -0.42
    },
    {
     "el": "C",
     "x": -4.105,
     "y": 2.367,
     "z": -0.972
    },
    {
     "el": "C",
     "x": -0.298,
     "y": 0.289,
     "z": 0.835
    },
    {
     "el": "C",
     "x": -0.215,
     "y": -0.207,
     "z": -0.615
    },
    {
     "el": "C",
     "x": 0.427,
     "y": 0.555,
     "z": -1.609
    },
    {
     "el": "C",
     "x": 0.499,
     "y": 0.099,
     "z": -2.926
    },
    {
     "el": "C",
     "x": -0.068,
     "y": -1.127,
     "z": -3.275
    },
    {
     "el": "C",
     "x": -0.71,
     "y": -1.894,
     "z": -2.294
    },
    {
     "el": "N",
     "x": -1.307,
     "y": -3.184,
     "z": -2.66
    },
    {
     "el": "O",
     "x": -1.868,
     "y": -3.838,
     "z": -1.77
    },
    {
     "el": "O",
     "x": -1.216,
     "y": -3.546,
     "z": -3.843
    },
    {
     "el": "C",
     "x": -0.786,
     "y": -1.441,
     "z": -0.969
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     1
    ],
    [
     3,
     4,
     2
    ],
    [
     3,
     5,
     1
    ],
    [
     5,
     6,
     2
    ],
    [
     6,
     7,
     1
    ],
    [
     6,
     8,
     1
    ],
    [
     8,
     9,
     1
    ],
    [
     9,
     10,
     1
    ],
    [
     9,
     11,
     2
    ],
    [
     11,
     12,
     1
    ],
    [
     12,
     13,
     2
    ],
    [
     12,
     14,
     1
    ],
    [
     14,
     15,
     1
    ],
    [
     11,
     16,
     1
    ],
    [
     16,
     17,
     1
    ],
    [
     17,
     18,
     2
    ],
    [
     18,
     19,
     2
    ],
    [
     19,
     20,
     2
    ],
    [
     20,
     21,
     2
    ],
    [
     21,
     22,
     1
    ],
    [
     22,
     23,
     2
    ],
    [
     22,
     24,
     1
    ],
    [
     21,
     25,
     2
    ],
    [
     16,
     5,
     1
    ],
    [
     25,
     17,
     2
    ]
   ]
  },
  "COUYJEVMBVSIHV-SFHVURJKSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 8.891,
     "y": 1.234,
     "z": 0.676
    },
    {
     "el": "O",
     "x": 7.74,
     "y": 1.95,
     "z": 0.248
    },
    {
     "el": "C",
     "x": 6.547,
     "y": 1.282,
     "z": 0.285
    },
    {
     "el": "C",
     "x": 5.445,
     "y": 2.029,
     "z": -0.133
    },
    {
     "el": "C",
     "x": 4.165,
     "y": 1.469,
     "z": -0.145
    },
    {
     "el": "C",
     "x": 3.966,
     "y": 0.147,
     "z": 0.269
    },
    {
     "el": "C",
     "x": 2.582,
     "y": -0.466,
     "z": 0.257
    },
    {
     "el": "C",
     "x": 1.715,
     "y": -0.276,
     "z": 1.543
    },
    {
     "el": "C",
     "x": 2.435,
     "y": -0.862,
     "z": 2.775
    },
    {
     "el": "C",
     "x": 1.419,
     "y": 1.209,
     "z": 1.822
    },
    {
     "el": "N",
     "x": 0.455,
     "y": -1.052,
     "z": 1.445
    },
    {
     "el": "C",
     "x": -0.541,
     "y": -0.566,
     "z": 0.475
    },
    {
     "el": "C",
     "x": -1.686,
     "y": -1.597,
     "z": 0.318
    },
    {
     "el": "O",
     "x": -1.128,
     "y": -2.853,
     "z": -0.111
    },
    {
     "el": "C",
     "x": -2.72,
     "y": -1.129,
     "z": -0.688
    },
    {
     "el": "C",
     "x": -2.558,
     "y": -1.405,
     "z": -2.059
    },
    {
     "el": "C",
     "x": -3.494,
     "y": -0.947,
     "z": -2.982
    },
    {
     "el": "O",
     "x": -3.359,
     "y": -1.203,
     "z": -4.314
    },
    {
     "el": "C",
     "x": -4.596,
     "y": -0.207,
     "z": -2.576
    },
    {
     "el": "C",
     "x": -4.763,
     "y": 0.08,
     "z": -1.223
    },
    {
     "el": "C",
     "x": -3.834,
     "y": -0.375,
     "z": -0.278
    },
    {
     "el": "O",
     "x": -3.923,
     "y": -0.072,
     "z": 1.054
    },
    {
     "el": "C",
     "x": -5.173,
     "y": 0.445,
     "z": 1.483
    },
    {
     "el": "C",
     "x": -6.107,
     "y": 1.125,
     "z": 0.487
    },
    {
     "el": "O",
     "x": -7.056,
     "y": 1.828,
     "z": 0.826
    },
    {
     "el": "N",
     "x": -5.855,
     "y": 0.852,
     "z": -0.826
    },
    {
     "el": "C",
     "x": 5.076,
     "y": -0.602,
     "z": 0.68
    },
    {
     "el": "C",
     "x": 6.358,
     "y": -0.039,
     "z": 0.691
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     2
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     2
    ],
    [
     5,
     6,
     1
    ],
    [
     6,
     7,
     1
    ],
    [
     7,
     8,
     1
    ],
    [
     7,
     9,
     1
    ],
    [
     7,
     10,
     1
    ],
    [
     10,
     11,
     1
    ],
    [
     11,
     12,
     1
    ],
    [
     12,
     13,
     1
    ],
    [
     12,
     14,
     1
    ],
    [
     14,
     15,
     2
    ],
    [
     15,
     16,
     2
    ],
    [
     16,
     17,
     1
    ],
    [
     16,
     18,
     2
    ],
    [
     18,
     19,
     2
    ],
    [
     19,
     20,
     2
    ],
    [
     20,
     21,
     1
    ],
    [
     21,
     22,
     1
    ],
    [
     22,
     23,
     1
    ],
    [
     23,
     24,
     2
    ],
    [
     23,
     25,
     1
    ],
    [
     5,
     26,
     2
    ],
    [
     26,
     27,
     2
    ],
    [
     27,
     2,
     2
    ],
    [
     20,
     14,
     2
    ],
    [
     25,
     19,
     1
    ]
   ]
  },
  "XIQVNETUBQGFHX-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 2.647,
     "y": -2.614,
     "z": 2.407
    },
    {
     "el": "C",
     "x": 3.045,
     "y": -1.585,
     "z": 1.352
    },
    {
     "el": "N",
     "x": 4.133,
     "y": -0.658,
     "z": 1.71
    },
    {
     "el": "C",
     "x": 5.415,
     "y": -1.319,
     "z": 2.0
    },
    {
     "el": "C",
     "x": 5.957,
     "y": -2.15,
     "z": 0.842
    },
    {
     "el": "C",
     "x": 3.782,
     "y": 0.257,
     "z": 2.809
    },
    {
     "el": "C",
     "x": 2.652,
     "y": 1.136,
     "z": 2.467
    },
    {
     "el": "C",
     "x": 1.715,
     "y": 1.829,
     "z": 2.173
    },
    {
     "el": "C",
     "x": 0.553,
     "y": 2.631,
     "z": 1.783
    },
    {
     "el": "O",
     "x": -0.469,
     "y": 1.758,
     "z": 1.286
    },
    {
     "el": "C",
     "x": -0.575,
     "y": 1.685,
     "z": -0.077
    },
    {
     "el": "O",
     "x": 0.069,
     "y": 2.362,
     "z": -0.869
    },
    {
     "el": "C",
     "x": -1.621,
     "y": 0.587,
     "z": -0.463
    },
    {
     "el": "O",
     "x": -2.567,
     "y": 0.44,
     "z": 0.613
    },
    {
     "el": "C",
     "x": -0.888,
     "y": -0.745,
     "z": -0.692
    },
    {
     "el": "C",
     "x": 0.198,
     "y": -0.82,
     "z": -1.584
    },
    {
     "el": "C",
     "x": 0.865,
     "y": -2.027,
     "z": -1.81
    },
    {
     "el": "C",
     "x": 0.455,
     "y": -3.183,
     "z": -1.153
    },
    {
     "el": "C",
     "x": -0.622,
     "y": -3.135,
     "z": -0.274
    },
    {
     "el": "C",
     "x": -1.289,
     "y": -1.928,
     "z": -0.047
    },
    {
     "el": "C",
     "x": -2.423,
     "y": 1.042,
     "z": -1.728
    },
    {
     "el": "C",
     "x": -3.366,
     "y": -0.067,
     "z": -2.257
    },
    {
     "el": "C",
     "x": -4.422,
     "y": 0.494,
     "z": -3.202
    },
    {
     "el": "C",
     "x": -5.349,
     "y": 1.479,
     "z": -2.494
    },
    {
     "el": "C",
     "x": -4.697,
     "y": 2.164,
     "z": -1.294
    },
    {
     "el": "C",
     "x": -3.199,
     "y": 2.367,
     "z": -1.497
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     1
    ],
    [
     3,
     4,
     1
    ],
    [
     2,
     5,
     1
    ],
    [
     5,
     6,
     1
    ],
    [
     6,
     7,
     3
    ],
    [
     7,
     8,
     1
    ],
    [
     8,
     9,
     1
    ],
    [
     9,
     10,
     1
    ],
    [
     10,
     11,
     2
    ],
    [
     10,
     12,
     1
    ],
    [
     12,
     13,
     1
    ],
    [
     12,
     14,
     1
    ],
    [
     14,
     15,
     2
    ],
    [
     15,
     16,
     2
    ],
    [
     16,
     17,
     2
    ],
    [
     17,
     18,
     2
    ],
    [
     18,
     19,
     2
    ],
    [
     12,
     20,
     1
    ],
    [
     20,
     21,
     1
    ],
    [
     21,
     22,
     1
    ],
    [
     22,
     23,
     1
    ],
    [
     23,
     24,
     1
    ],
    [
     24,
     25,
     1
    ],
    [
     19,
     14,
     2
    ],
    [
     25,
     20,
     1
    ]
   ]
  },
  "OYKZKGBMHATGTA-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": -3.973,
     "y": 1.997,
     "z": 1.572
    },
    {
     "el": "O",
     "x": -3.382,
     "y": 0.713,
     "z": 1.395
    },
    {
     "el": "C",
     "x": -3.507,
     "y": 0.124,
     "z": 0.164
    },
    {
     "el": "C",
     "x": -4.276,
     "y": 0.641,
     "z": -0.882
    },
    {
     "el": "C",
     "x": -4.35,
     "y": -0.042,
     "z": -2.092
    },
    {
     "el": "F",
     "x": -5.092,
     "y": 0.463,
     "z": -3.086
    },
    {
     "el": "C",
     "x": -3.675,
     "y": -1.237,
     "z": -2.286
    },
    {
     "el": "C",
     "x": -2.907,
     "y": -1.762,
     "z": -1.249
    },
    {
     "el": "C",
     "x": -2.807,
     "y": -1.088,
     "z": -0.016
    },
    {
     "el": "C",
     "x": -1.968,
     "y": -1.686,
     "z": 1.093
    },
    {
     "el": "N",
     "x": -0.554,
     "y": -1.771,
     "z": 0.726
    },
    {
     "el": "C",
     "x": 0.083,
     "y": -2.935,
     "z": 0.373
    },
    {
     "el": "C",
     "x": 1.4,
     "y": -2.637,
     "z": 0.114
    },
    {
     "el": "C",
     "x": 1.585,
     "y": -1.243,
     "z": 0.335
    },
    {
     "el": "C",
     "x": 2.696,
     "y": -0.38,
     "z": 0.239
    },
    {
     "el": "C",
     "x": 2.452,
     "y": 0.957,
     "z": 0.588
    },
    {
     "el": "N",
     "x": 1.249,
     "y": 1.449,
     "z": 0.972
    },
    {
     "el": "C",
     "x": 0.189,
     "y": 0.62,
     "z": 1.046
    },
    {
     "el": "C",
     "x": 0.349,
     "y": -0.725,
     "z": 0.732
    },
    {
     "el": "C",
     "x": 3.574,
     "y": 1.962,
     "z": 0.529
    },
    {
     "el": "O",
     "x": 3.428,
     "y": 3.157,
     "z": 0.781
    },
    {
     "el": "N",
     "x": 4.817,
     "y": 1.459,
     "z": 0.137
    },
    {
     "el": "O",
     "x": 5.717,
     "y": 2.481,
     "z": -0.273
    },
    {
     "el": "C",
     "x": 4.876,
     "y": 0.317,
     "z": -0.752
    },
    {
     "el": "C",
     "x": 4.076,
     "y": -0.834,
     "z": -0.158
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     2
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     1
    ],
    [
     4,
     6,
     2
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     1
    ],
    [
     9,
     10,
     1
    ],
    [
     10,
     11,
     2
    ],
    [
     11,
     12,
     2
    ],
    [
     12,
     13,
     2
    ],
    [
     13,
     14,
     2
    ],
    [
     14,
     15,
     2
    ],
    [
     15,
     16,
     2
    ],
    [
     16,
     17,
     2
    ],
    [
     17,
     18,
     2
    ],
    [
     15,
     19,
     1
    ],
    [
     19,
     20,
     2
    ],
    [
     19,
     21,
     1
    ],
    [
     21,
     22,
     1
    ],
    [
     21,
     23,
     1
    ],
    [
     23,
     24,
     1
    ],
    [
     8,
     2,
     2
    ],
    [
     18,
     10,
     2
    ],
    [
     18,
     13,
     2
    ],
    [
     24,
     14,
     1
    ]
   ]
  },
  "BPKAHTKRCLCHEA-UBFJEZKGSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": -3.031,
     "y": -1.176,
     "z": 2.573
    },
    {
     "el": "C",
     "x": -3.136,
     "y": 0.04,
     "z": 1.646
    },
    {
     "el": "C",
     "x": -3.98,
     "y": -0.328,
     "z": 0.447
    },
    {
     "el": "C",
     "x": -5.088,
     "y": 0.336,
     "z": 0.08
    },
    {
     "el": "C",
     "x": -5.946,
     "y": -0.039,
     "z": -1.114
    },
    {
     "el": "C",
     "x": -5.769,
     "y": 1.056,
     "z": -2.175
    },
    {
     "el": "C",
     "x": -7.439,
     "y": -0.292,
     "z": -0.717
    },
    {
     "el": "C",
     "x": -7.555,
     "y": -1.365,
     "z": 0.376
    },
    {
     "el": "C",
     "x": -8.278,
     "y": -0.736,
     "z": -1.925
    },
    {
     "el": "O",
     "x": -8.034,
     "y": 0.901,
     "z": -0.19
    },
    {
     "el": "C",
     "x": -1.811,
     "y": 0.746,
     "z": 1.242
    },
    {
     "el": "C",
     "x": -0.895,
     "y": 1.1,
     "z": 2.44
    },
    {
     "el": "C",
     "x": 0.534,
     "y": 1.198,
     "z": 1.89
    },
    {
     "el": "C",
     "x": 0.379,
     "y": 1.105,
     "z": 0.37
    },
    {
     "el": "C",
     "x": 1.563,
     "y": 0.724,
     "z": -0.499
    },
    {
     "el": "C",
     "x": 2.834,
     "y": 0.73,
     "z": -0.047
    },
    {
     "el": "C",
     "x": 4.006,
     "y": 0.35,
     "z": -0.81
    },
    {
     "el": "C",
     "x": 5.284,
     "y": 0.338,
     "z": -0.383
    },
    {
     "el": "C",
     "x": 5.78,
     "y": 0.705,
     "z": 1.002
    },
    {
     "el": "C",
     "x": 6.647,
     "y": -0.412,
     "z": 1.61
    },
    {
     "el": "O",
     "x": 5.853,
     "y": -1.562,
     "z": 1.908
    },
    {
     "el": "C",
     "x": 7.779,
     "y": -0.828,
     "z": 0.673
    },
    {
     "el": "C",
     "x": 7.254,
     "y": -1.21,
     "z": -0.712
    },
    {
     "el": "O",
     "x": 8.375,
     "y": -1.463,
     "z": -1.562
    },
    {
     "el": "C",
     "x": 6.398,
     "y": -0.089,
     "z": -1.316
    },
    {
     "el": "C",
     "x": 1.17,
     "y": 0.339,
     "z": -1.916
    },
    {
     "el": "C",
     "x": -0.262,
     "y": 0.749,
     "z": -2.275
    },
    {
     "el": "C",
     "x": -1.33,
     "y": 0.257,
     "z": -1.283
    },
    {
     "el": "C",
     "x": -0.833,
     "y": 0.147,
     "z": 0.181
    },
    {
     "el": "C",
     "x": -0.471,
     "y": -1.324,
     "z": 0.487
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     2
    ],
    [
     3,
     4,
     1
    ],
    [
     4,
     5,
     1
    ],
    [
     4,
     6,
     1
    ],
    [
     6,
     7,
     1
    ],
    [
     6,
     8,
     1
    ],
    [
     6,
     9,
     1
    ],
    [
     1,
     10,
     1
    ],
    [
     10,
     11,
     1
    ],
    [
     11,
     12,
     1
    ],
    [
     12,
     13,
     1
    ],
    [
     13,
     14,
     1
    ],
    [
     14,
     15,
     2
    ],
    [
     15,
     16,
     1
    ],
    [
     16,
     17,
     2
    ],
    [
     17,
     18,
     1
    ],
    [
     18,
     19,
     1
    ],
    [
     19,
     20,
     1
    ],
    [
     19,
     21,
     1
    ],
    [
     21,
     22,
     1
    ],
    [
     22,
     23,
     1
    ],
    [
     22,
     24,
     1
    ],
    [
     14,
     25,
     1
    ],
    [
     25,
     26,
     1
    ],
    [
     26,
     27,
     1
    ],
    [
     27,
     28,
     1
    ],
    [
     28,
     29,
     1
    ],
    [
     28,
     10,
     1
    ],
    [
     28,
     13,
     1
    ],
    [
     24,
     17,
     1
    ]
   ]
  },
  "DZVPGIORVGSQMC-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": -2.948,
     "y": 2.273,
     "z": -0.048
    },
    {
     "el": "O",
     "x": -1.572,
     "y": 2.595,
     "z": -0.23
    },
    {
     "el": "C",
     "x": -0.73,
     "y": 1.503,
     "z": -0.18
    },
    {
     "el": "N",
     "x": -1.268,
     "y": 0.283,
     "z": 0.055
    },
    {
     "el": "C",
     "x": -0.463,
     "y": -0.827,
     "z": 0.091
    },
    {
     "el": "C",
     "x": -1.151,
     "y": -2.178,
     "z": 0.336
    },
    {
     "el": "Cl",
     "x": -0.558,
     "y": -2.95,
     "z": 1.846
    },
    {
     "el": "Cl",
     "x": -0.952,
     "y": -3.284,
     "z": -1.062
    },
    {
     "el": "Cl",
     "x": -2.946,
     "y": -1.993,
     "z": 0.561
    },
    {
     "el": "C",
     "x": 0.922,
     "y": -0.694,
     "z": -0.095
    },
    {
     "el": "Cl",
     "x": 2.003,
     "y": -2.05,
     "z": -0.102
    },
    {
     "el": "C",
     "x": 1.462,
     "y": 0.591,
     "z": -0.296
    },
    {
     "el": "O",
     "x": 2.815,
     "y": 0.735,
     "z": -0.512
    },
    {
     "el": "C",
     "x": 3.502,
     "y": 1.003,
     "z": 0.714
    },
    {
     "el": "C",
     "x": 0.627,
     "y": 1.709,
     "z": -0.371
    },
    {
     "el": "Cl",
     "x": 1.257,
     "y": 3.283,
     "z": -0.706
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     2
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     1
    ],
    [
     5,
     7,
     1
    ],
    [
     5,
     8,
     1
    ],
    [
     4,
     9,
     2
    ],
    [
     9,
     10,
     1
    ],
    [
     9,
     11,
     2
    ],
    [
     11,
     12,
     1
    ],
    [
     12,
     13,
     1
    ],
    [
     11,
     14,
     2
    ],
    [
     14,
     15,
     1
    ],
    [
     14,
     2,
     2
    ]
   ]
  },
  "CGMJQQJSWIRRRL-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "O",
     "x": 3.076,
     "y": -2.917,
     "z": 1.378
    },
    {
     "el": "C",
     "x": 2.462,
     "y": -2.045,
     "z": 0.76
    },
    {
     "el": "C",
     "x": 1.649,
     "y": -2.342,
     "z": -0.484
    },
    {
     "el": "N",
     "x": 0.244,
     "y": -2.022,
     "z": -0.271
    },
    {
     "el": "C",
     "x": -0.112,
     "y": -0.79,
     "z": -0.156
    },
    {
     "el": "C",
     "x": -1.565,
     "y": -0.545,
     "z": 0.039
    },
    {
     "el": "C",
     "x": -1.998,
     "y": -0.172,
     "z": 1.318
    },
    {
     "el": "C",
     "x": -3.355,
     "y": 0.054,
     "z": 1.551
    },
    {
     "el": "C",
     "x": -4.275,
     "y": -0.095,
     "z": 0.513
    },
    {
     "el": "C",
     "x": -3.842,
     "y": -0.472,
     "z": -0.761
    },
    {
     "el": "C",
     "x": -2.485,
     "y": -0.701,
     "z": -1.003
    },
    {
     "el": "Cl",
     "x": -2.004,
     "y": -1.11,
     "z": -2.61
    },
    {
     "el": "C",
     "x": 0.796,
     "y": 0.396,
     "z": -0.143
    },
    {
     "el": "C",
     "x": 0.338,
     "y": 1.588,
     "z": -0.732
    },
    {
     "el": "C",
     "x": 1.066,
     "y": 2.768,
     "z": -0.59
    },
    {
     "el": "Br",
     "x": 0.433,
     "y": 4.363,
     "z": -1.381
    },
    {
     "el": "C",
     "x": 2.243,
     "y": 2.784,
     "z": 0.149
    },
    {
     "el": "C",
     "x": 2.711,
     "y": 1.601,
     "z": 0.725
    },
    {
     "el": "C",
     "x": 2.015,
     "y": 0.394,
     "z": 0.557
    },
    {
     "el": "N",
     "x": 2.604,
     "y": -0.737,
     "z": 1.14
    }
   ],
   "bonds": [
    [
     0,
     1,
     2
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     1
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     2
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     2
    ],
    [
     9,
     10,
     2
    ],
    [
     10,
     11,
     1
    ],
    [
     4,
     12,
     1
    ],
    [
     12,
     13,
     2
    ],
    [
     13,
     14,
     2
    ],
    [
     14,
     15,
     1
    ],
    [
     14,
     16,
     2
    ],
    [
     16,
     17,
     2
    ],
    [
     17,
     18,
     2
    ],
    [
     18,
     19,
     1
    ],
    [
     19,
     1,
     1
    ],
    [
     10,
     5,
     2
    ],
    [
     18,
     12,
     2
    ]
   ]
  },
  "CXOFVDLJLONNDW-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "O",
     "x": -0.098,
     "y": -3.711,
     "z": 1.417
    },
    {
     "el": "C",
     "x": -0.146,
     "y": -2.739,
     "z": 0.685
    },
    {
     "el": "N",
     "x": -0.242,
     "y": -2.762,
     "z": -0.659
    },
    {
     "el": "C",
     "x": -0.136,
     "y": -1.503,
     "z": -1.168
    },
    {
     "el": "O",
     "x": -0.11,
     "y": -1.262,
     "z": -2.369
    },
    {
     "el": "C",
     "x": -0.038,
     "y": -0.481,
     "z": 0.011
    },
    {
     "el": "C",
     "x": -1.259,
     "y": 0.449,
     "z": -0.014
    },
    {
     "el": "C",
     "x": -1.376,
     "y": 1.416,
     "z": -1.032
    },
    {
     "el": "C",
     "x": -2.472,
     "y": 2.28,
     "z": -1.085
    },
    {
     "el": "C",
     "x": -3.474,
     "y": 2.193,
     "z": -0.123
    },
    {
     "el": "C",
     "x": -3.383,
     "y": 1.241,
     "z": 0.889
    },
    {
     "el": "C",
     "x": -2.287,
     "y": 0.376,
     "z": 0.944
    },
    {
     "el": "C",
     "x": 1.295,
     "y": 0.277,
     "z": 0.1
    },
    {
     "el": "C",
     "x": 1.507,
     "y": 1.177,
     "z": 1.167
    },
    {
     "el": "C",
     "x": 2.708,
     "y": 1.877,
     "z": 1.295
    },
    {
     "el": "C",
     "x": 3.724,
     "y": 1.693,
     "z": 0.363
    },
    {
     "el": "C",
     "x": 3.538,
     "y": 0.81,
     "z": -0.697
    },
    {
     "el": "C",
     "x": 2.336,
     "y": 0.108,
     "z": -0.828
    },
    {
     "el": "N",
     "x": -0.086,
     "y": -1.44,
     "z": 1.105
    }
   ],
   "bonds": [
    [
     0,
     1,
     2
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     1
    ],
    [
     3,
     4,
     2
    ],
    [
     3,
     5,
     1
    ],
    [
     5,
     6,
     1
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     2
    ],
    [
     9,
     10,
     2
    ],
    [
     10,
     11,
     2
    ],
    [
     5,
     12,
     1
    ],
    [
     12,
     13,
     2
    ],
    [
     13,
     14,
     2
    ],
    [
     14,
     15,
     2
    ],
    [
     15,
     16,
     2
    ],
    [
     16,
     17,
     2
    ],
    [
     5,
     18,
     1
    ],
    [
     18,
     1,
     1
    ],
    [
     11,
     6,
     2
    ],
    [
     17,
     12,
     2
    ]
   ]
  },
  "USCSJAIWXWYTEH-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 6.496,
     "y": -1.763,
     "z": -2.81
    },
    {
     "el": "C",
     "x": 5.266,
     "y": -0.908,
     "z": -2.658
    },
    {
     "el": "C",
     "x": 5.242,
     "y": 0.442,
     "z": -2.63
    },
    {
     "el": "C",
     "x": 6.459,
     "y": 1.314,
     "z": -2.811
    },
    {
     "el": "C",
     "x": 3.949,
     "y": 1.128,
     "z": -2.421
    },
    {
     "el": "C",
     "x": 3.807,
     "y": 2.519,
     "z": -2.337
    },
    {
     "el": "C",
     "x": 2.549,
     "y": 3.104,
     "z": -2.136
    },
    {
     "el": "C",
     "x": 1.404,
     "y": 2.317,
     "z": -2.01
    },
    {
     "el": "O",
     "x": 0.245,
     "y": 3.016,
     "z": -1.818
    },
    {
     "el": "C",
     "x": -0.957,
     "y": 2.251,
     "z": -1.683
    },
    {
     "el": "C",
     "x": -2.108,
     "y": 3.23,
     "z": -1.465
    },
    {
     "el": "C",
     "x": -3.475,
     "y": 2.542,
     "z": -1.427
    },
    {
     "el": "N",
     "x": -3.576,
     "y": 1.469,
     "z": -0.435
    },
    {
     "el": "C",
     "x": -3.542,
     "y": 1.939,
     "z": 0.956
    },
    {
     "el": "C",
     "x": -3.549,
     "y": 0.771,
     "z": 1.983
    },
    {
     "el": "N",
     "x": -4.162,
     "y": -0.485,
     "z": 1.5
    },
    {
     "el": "C",
     "x": -4.608,
     "y": -1.351,
     "z": 2.597
    },
    {
     "el": "C",
     "x": -3.47,
     "y": -1.866,
     "z": 3.456
    },
    {
     "el": "C",
     "x": -2.409,
     "y": -2.58,
     "z": 2.878
    },
    {
     "el": "C",
     "x": -1.364,
     "y": -3.066,
     "z": 3.667
    },
    {
     "el": "C",
     "x": -1.378,
     "y": -2.845,
     "z": 5.041
    },
    {
     "el": "Cl",
     "x": -0.093,
     "y": -3.442,
     "z": 6.017
    },
    {
     "el": "C",
     "x": -2.427,
     "y": -2.143,
     "z": 5.633
    },
    {
     "el": "C",
     "x": -3.471,
     "y": -1.656,
     "z": 4.843
    },
    {
     "el": "C",
     "x": -5.252,
     "y": -0.188,
     "z": 0.564
    },
    {
     "el": "C",
     "x": -4.782,
     "y": 0.644,
     "z": -0.66
    },
    {
     "el": "C",
     "x": 1.528,
     "y": 0.934,
     "z": -2.086
    },
    {
     "el": "C",
     "x": 2.791,
     "y": 0.367,
     "z": -2.288
    },
    {
     "el": "O",
     "x": 2.83,
     "y": -1.035,
     "z": -2.348
    },
    {
     "el": "C",
     "x": 4.019,
     "y": -1.717,
     "z": -2.528
    },
    {
     "el": "O",
     "x": 4.037,
     "y": -2.943,
     "z": -2.585
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     2
    ],
    [
     2,
     3,
     1
    ],
    [
     2,
     4,
     2
    ],
    [
     4,
     5,
     2
    ],
    [
     5,
     6,
     2
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     1
    ],
    [
     8,
     9,
     1
    ],
    [
     9,
     10,
     1
    ],
    [
     10,
     11,
     1
    ],
    [
     11,
     12,
     1
    ],
    [
     12,
     13,
     1
    ],
    [
     13,
     14,
     1
    ],
    [
     14,
     15,
     1
    ],
    [
     15,
     16,
     1
    ],
    [
     16,
     17,
     1
    ],
    [
     17,
     18,
     2
    ],
    [
     18,
     19,
     2
    ],
    [
     19,
     20,
     2
    ],
    [
     20,
     21,
     1
    ],
    [
     20,
     22,
     2
    ],
    [
     22,
     23,
     2
    ],
    [
     15,
     24,
     1
    ],
    [
     24,
     25,
     1
    ],
    [
     7,
     26,
     2
    ],
    [
     26,
     27,
     2
    ],
    [
     27,
     28,
     2
    ],
    [
     28,
     29,
     2
    ],
    [
     29,
     30,
     2
    ],
    [
     29,
     1,
     2
    ],
    [
     27,
     4,
     2
    ],
    [
     25,
     12,
     1
    ],
    [
     23,
     17,
     2
    ]
   ]
  },
  "IVVNZDGDKPTYHK-SNVBAGLBSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": -1.645,
     "y": -1.782,
     "z": -1.597
    },
    {
     "el": "C",
     "x": -1.422,
     "y": -0.673,
     "z": -0.56
    },
    {
     "el": "N",
     "x": -0.724,
     "y": 0.413,
     "z": -1.246
    },
    {
     "el": "C",
     "x": 0.274,
     "y": 1.189,
     "z": -0.732
    },
    {
     "el": "N",
     "x": 1.279,
     "y": 0.913,
     "z": 0.024
    },
    {
     "el": "C",
     "x": 1.602,
     "y": -0.391,
     "z": 0.406
    },
    {
     "el": "C",
     "x": 1.559,
     "y": -0.737,
     "z": 1.754
    },
    {
     "el": "C",
     "x": 1.905,
     "y": -2.027,
     "z": 2.113
    },
    {
     "el": "N",
     "x": 2.294,
     "y": -2.973,
     "z": 1.231
    },
    {
     "el": "C",
     "x": 2.369,
     "y": -2.599,
     "z": -0.064
    },
    {
     "el": "C",
     "x": 2.045,
     "y": -1.333,
     "z": -0.519
    },
    {
     "el": "N",
     "x": 0.114,
     "y": 2.514,
     "z": -1.17
    },
    {
     "el": "C",
     "x": 0.98,
     "y": 3.407,
     "z": -0.688
    },
    {
     "el": "N",
     "x": 1.676,
     "y": 4.254,
     "z": -0.315
    },
    {
     "el": "C",
     "x": -2.735,
     "y": -0.169,
     "z": 0.139
    },
    {
     "el": "C",
     "x": -3.745,
     "y": 0.446,
     "z": -0.849
    },
    {
     "el": "C",
     "x": -3.43,
     "y": -1.344,
     "z": 0.863
    },
    {
     "el": "C",
     "x": -2.397,
     "y": 0.89,
     "z": 1.211
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     1
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     2
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     2
    ],
    [
     9,
     10,
     2
    ],
    [
     3,
     11,
     1
    ],
    [
     11,
     12,
     1
    ],
    [
     12,
     13,
     3
    ],
    [
     1,
     14,
     1
    ],
    [
     14,
     15,
     1
    ],
    [
     14,
     16,
     1
    ],
    [
     14,
     17,
     1
    ],
    [
     10,
     5,
     2
    ]
   ]
  },
  "JZQKKSLKJUAGIC-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": -6.223,
     "y": -0.654,
     "z": 0.082
    },
    {
     "el": "C",
     "x": -4.92,
     "y": -0.269,
     "z": -0.623
    },
    {
     "el": "C",
     "x": -4.556,
     "y": 1.188,
     "z": -0.343
    },
    {
     "el": "N",
     "x": -3.838,
     "y": -1.231,
     "z": -0.358
    },
    {
     "el": "C",
     "x": -3.272,
     "y": -1.208,
     "z": 0.996
    },
    {
     "el": "C",
     "x": -2.006,
     "y": -0.348,
     "z": 1.162
    },
    {
     "el": "O",
     "x": -1.531,
     "y": -0.504,
     "z": 2.511
    },
    {
     "el": "C",
     "x": -0.889,
     "y": -0.75,
     "z": 0.189
    },
    {
     "el": "O",
     "x": 0.234,
     "y": 0.102,
     "z": 0.46
    },
    {
     "el": "C",
     "x": 1.375,
     "y": -0.112,
     "z": -0.267
    },
    {
     "el": "C",
     "x": 1.511,
     "y": -1.053,
     "z": -1.3
    },
    {
     "el": "C",
     "x": 2.717,
     "y": -1.203,
     "z": -1.989
    },
    {
     "el": "C",
     "x": 3.832,
     "y": -0.424,
     "z": -1.676
    },
    {
     "el": "C",
     "x": 3.691,
     "y": 0.513,
     "z": -0.649
    },
    {
     "el": "N",
     "x": 4.605,
     "y": 1.406,
     "z": -0.134
    },
    {
     "el": "C",
     "x": 4.036,
     "y": 2.141,
     "z": 0.871
    },
    {
     "el": "C",
     "x": 2.734,
     "y": 1.719,
     "z": 1.011
    },
    {
     "el": "C",
     "x": 2.499,
     "y": 0.686,
     "z": 0.056
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     1,
     3,
     1
    ],
    [
     3,
     4,
     1
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     1
    ],
    [
     5,
     7,
     1
    ],
    [
     7,
     8,
     1
    ],
    [
     8,
     9,
     1
    ],
    [
     9,
     10,
     2
    ],
    [
     10,
     11,
     2
    ],
    [
     11,
     12,
     2
    ],
    [
     12,
     13,
     2
    ],
    [
     13,
     14,
     2
    ],
    [
     14,
     15,
     2
    ],
    [
     15,
     16,
     2
    ],
    [
     16,
     17,
     2
    ],
    [
     17,
     9,
     2
    ],
    [
     17,
     13,
     2
    ]
   ]
  },
  "RMHMFHUVIITRHF-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 5.946,
     "y": 1.432,
     "z": -1.042
    },
    {
     "el": "N",
     "x": 4.803,
     "y": 0.805,
     "z": -0.392
    },
    {
     "el": "C",
     "x": 5.053,
     "y": -0.618,
     "z": -0.1
    },
    {
     "el": "C",
     "x": 3.78,
     "y": -1.498,
     "z": 0.039
    },
    {
     "el": "N",
     "x": 2.609,
     "y": -0.74,
     "z": 0.489
    },
    {
     "el": "C",
     "x": 1.438,
     "y": -1.612,
     "z": 0.707
    },
    {
     "el": "C",
     "x": 0.329,
     "y": -0.864,
     "z": 1.488
    },
    {
     "el": "O",
     "x": 0.506,
     "y": -0.631,
     "z": 2.688
    },
    {
     "el": "N",
     "x": -0.74,
     "y": -0.371,
     "z": 0.72
    },
    {
     "el": "C",
     "x": -1.234,
     "y": -1.029,
     "z": -0.437
    },
    {
     "el": "C",
     "x": -1.405,
     "y": -2.427,
     "z": -0.415
    },
    {
     "el": "C",
     "x": -1.857,
     "y": -3.114,
     "z": -1.543
    },
    {
     "el": "C",
     "x": -2.144,
     "y": -2.416,
     "z": -2.71
    },
    {
     "el": "C",
     "x": -1.997,
     "y": -1.03,
     "z": -2.74
    },
    {
     "el": "C",
     "x": -1.563,
     "y": -0.33,
     "z": -1.6
    },
    {
     "el": "C",
     "x": -1.431,
     "y": 1.135,
     "z": -1.727
    },
    {
     "el": "O",
     "x": -1.1,
     "y": 1.621,
     "z": -2.807
    },
    {
     "el": "N",
     "x": -1.804,
     "y": 1.959,
     "z": -0.699
    },
    {
     "el": "C",
     "x": -2.157,
     "y": 1.627,
     "z": 0.619
    },
    {
     "el": "C",
     "x": -2.956,
     "y": 2.549,
     "z": 1.305
    },
    {
     "el": "C",
     "x": -3.325,
     "y": 2.306,
     "z": 2.623
    },
    {
     "el": "C",
     "x": -2.869,
     "y": 1.147,
     "z": 3.218
    },
    {
     "el": "N",
     "x": -2.077,
     "y": 0.252,
     "z": 2.595
    },
    {
     "el": "C",
     "x": -1.698,
     "y": 0.498,
     "z": 1.316
    },
    {
     "el": "C",
     "x": 2.327,
     "y": 0.378,
     "z": -0.436
    },
    {
     "el": "C",
     "x": 3.567,
     "y": 0.969,
     "z": -1.161
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     1
    ],
    [
     3,
     4,
     1
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     1
    ],
    [
     6,
     7,
     2
    ],
    [
     6,
     8,
     1
    ],
    [
     8,
     9,
     1
    ],
    [
     9,
     10,
     2
    ],
    [
     10,
     11,
     2
    ],
    [
     11,
     12,
     2
    ],
    [
     12,
     13,
     2
    ],
    [
     13,
     14,
     2
    ],
    [
     14,
     15,
     1
    ],
    [
     15,
     16,
     2
    ],
    [
     15,
     17,
     1
    ],
    [
     17,
     18,
     1
    ],
    [
     18,
     19,
     2
    ],
    [
     19,
     20,
     2
    ],
    [
     20,
     21,
     2
    ],
    [
     21,
     22,
     2
    ],
    [
     22,
     23,
     2
    ],
    [
     4,
     24,
     1
    ],
    [
     24,
     25,
     1
    ],
    [
     25,
     1,
     1
    ],
    [
     23,
     8,
     1
    ],
    [
     14,
     9,
     2
    ],
    [
     23,
     18,
     2
    ]
   ]
  },
  "OQGWJZOWLHWFME-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": -3.582,
     "y": 0.875,
     "z": -1.824
    },
    {
     "el": "C",
     "x": -3.11,
     "y": -0.398,
     "z": -1.136
    },
    {
     "el": "C",
     "x": -2.238,
     "y": -0.105,
     "z": 0.039
    },
    {
     "el": "N",
     "x": -2.783,
     "y": 0.39,
     "z": 1.207
    },
    {
     "el": "C",
     "x": -1.778,
     "y": 0.549,
     "z": 2.164
    },
    {
     "el": "O",
     "x": -1.89,
     "y": 0.945,
     "z": 3.307
    },
    {
     "el": "N",
     "x": -0.609,
     "y": 0.146,
     "z": 1.516
    },
    {
     "el": "C",
     "x": -0.911,
     "y": -0.25,
     "z": 0.229
    },
    {
     "el": "C",
     "x": 0.089,
     "y": -0.776,
     "z": -0.733
    },
    {
     "el": "O",
     "x": -0.213,
     "y": -1.578,
     "z": -1.612
    },
    {
     "el": "C",
     "x": 1.5,
     "y": -0.34,
     "z": -0.607
    },
    {
     "el": "C",
     "x": 1.841,
     "y": 0.967,
     "z": -0.256
    },
    {
     "el": "C",
     "x": 3.185,
     "y": 1.283,
     "z": -0.177
    },
    {
     "el": "N",
     "x": 4.177,
     "y": 0.402,
     "z": -0.427
    },
    {
     "el": "C",
     "x": 3.817,
     "y": -0.847,
     "z": -0.792
    },
    {
     "el": "C",
     "x": 2.504,
     "y": -1.263,
     "z": -0.9
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     2
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     2
    ],
    [
     4,
     6,
     2
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     1
    ],
    [
     8,
     9,
     2
    ],
    [
     8,
     10,
     1
    ],
    [
     10,
     11,
     2
    ],
    [
     11,
     12,
     2
    ],
    [
     12,
     13,
     2
    ],
    [
     13,
     14,
     2
    ],
    [
     14,
     15,
     2
    ],
    [
     7,
     2,
     2
    ],
    [
     15,
     10,
     2
    ]
   ]
  },
  "RCSLUNOLLUVOOG-NSHDSACASA-N": {
   "atoms": [
    {
     "el": "C",
     "x": -5.883,
     "y": 1.484,
     "z": 0.082
    },
    {
     "el": "C",
     "x": -4.942,
     "y": 0.394,
     "z": -0.36
    },
    {
     "el": "C",
     "x": -5.475,
     "y": -0.998,
     "z": -0.161
    },
    {
     "el": "C",
     "x": -3.734,
     "y": 0.701,
     "z": -0.874
    },
    {
     "el": "C",
     "x": -2.664,
     "y": -0.228,
     "z": -1.379
    },
    {
     "el": "N",
     "x": -1.382,
     "y": -0.01,
     "z": -0.682
    },
    {
     "el": "C",
     "x": -0.289,
     "y": -0.575,
     "z": -1.479
    },
    {
     "el": "C",
     "x": 1.121,
     "y": -0.216,
     "z": -1.086
    },
    {
     "el": "C",
     "x": 2.105,
     "y": -0.243,
     "z": -2.108
    },
    {
     "el": "C",
     "x": 3.473,
     "y": -0.038,
     "z": -1.843
    },
    {
     "el": "Cl",
     "x": 4.602,
     "y": -0.085,
     "z": -3.142
    },
    {
     "el": "C",
     "x": 3.926,
     "y": 0.185,
     "z": -0.55
    },
    {
     "el": "C",
     "x": 2.964,
     "y": 0.2,
     "z": 0.434
    },
    {
     "el": "N",
     "x": 3.157,
     "y": 0.411,
     "z": 1.792
    },
    {
     "el": "C",
     "x": 1.914,
     "y": 0.403,
     "z": 2.431
    },
    {
     "el": "S",
     "x": 1.731,
     "y": 0.711,
     "z": 4.049
    },
    {
     "el": "N",
     "x": 0.939,
     "y": 0.112,
     "z": 1.443
    },
    {
     "el": "C",
     "x": 1.592,
     "y": 0.017,
     "z": 0.194
    },
    {
     "el": "C",
     "x": -0.485,
     "y": 0.305,
     "z": 1.613
    },
    {
     "el": "C",
     "x": -1.428,
     "y": -0.51,
     "z": 0.713
    },
    {
     "el": "C",
     "x": -1.243,
     "y": -2.022,
     "z": 0.915
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     1,
     3,
     2
    ],
    [
     3,
     4,
     1
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     1
    ],
    [
     6,
     7,
     1
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     2
    ],
    [
     9,
     10,
     1
    ],
    [
     9,
     11,
     2
    ],
    [
     11,
     12,
     2
    ],
    [
     12,
     13,
     2
    ],
    [
     13,
     14,
     2
    ],
    [
     14,
     15,
     2
    ],
    [
     14,
     16,
     2
    ],
    [
     16,
     17,
     2
    ],
    [
     16,
     18,
     1
    ],
    [
     18,
     19,
     1
    ],
    [
     19,
     20,
     1
    ],
    [
     19,
     5,
     1
    ],
    [
     17,
     7,
     2
    ],
    [
     17,
     12,
     2
    ]
   ]
  },
  "LZPZPHGJDAGEJZ-AKAIJSEGSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 7.747,
     "y": -1.4,
     "z": 2.719
    },
    {
     "el": "N",
     "x": 6.37,
     "y": -1.405,
     "z": 2.295
    },
    {
     "el": "C",
     "x": 5.703,
     "y": -0.221,
     "z": 2.059
    },
    {
     "el": "O",
     "x": 6.21,
     "y": 0.877,
     "z": 2.263
    },
    {
     "el": "C",
     "x": 4.357,
     "y": -0.363,
     "z": 1.531
    },
    {
     "el": "C",
     "x": 3.54,
     "y": -1.499,
     "z": 1.356
    },
    {
     "el": "N",
     "x": 2.347,
     "y": -1.219,
     "z": 0.83
    },
    {
     "el": "N",
     "x": 2.359,
     "y": 0.138,
     "z": 0.668
    },
    {
     "el": "C",
     "x": 1.242,
     "y": 0.869,
     "z": 0.127
    },
    {
     "el": "N",
     "x": 1.397,
     "y": 2.219,
     "z": 0.011
    },
    {
     "el": "C",
     "x": 0.391,
     "y": 2.959,
     "z": -0.506
    },
    {
     "el": "N",
     "x": 0.579,
     "y": 4.329,
     "z": -0.624
    },
    {
     "el": "C",
     "x": -0.795,
     "y": 2.311,
     "z": -0.881
    },
    {
     "el": "N",
     "x": -1.988,
     "y": 2.772,
     "z": -1.4
    },
    {
     "el": "C",
     "x": -2.726,
     "y": 1.692,
     "z": -1.552
    },
    {
     "el": "N",
     "x": -2.076,
     "y": 0.563,
     "z": -1.128
    },
    {
     "el": "C",
     "x": -2.599,
     "y": -0.787,
     "z": -1.095
    },
    {
     "el": "O",
     "x": -3.464,
     "y": -0.986,
     "z": -2.24
    },
    {
     "el": "C",
     "x": -4.59,
     "y": -1.789,
     "z": -1.814
    },
    {
     "el": "C",
     "x": -5.866,
     "y": -0.959,
     "z": -1.967
    },
    {
     "el": "O",
     "x": -6.996,
     "y": -1.71,
     "z": -1.549
    },
    {
     "el": "C",
     "x": -4.32,
     "y": -2.212,
     "z": -0.369
    },
    {
     "el": "O",
     "x": -3.527,
     "y": -3.413,
     "z": -0.331
    },
    {
     "el": "C",
     "x": -3.453,
     "y": -1.074,
     "z": 0.142
    },
    {
     "el": "O",
     "x": -2.714,
     "y": -1.459,
     "z": 1.294
    },
    {
     "el": "C",
     "x": -0.832,
     "y": 0.94,
     "z": -0.704
    },
    {
     "el": "N",
     "x": 0.14,
     "y": 0.156,
     "z": -0.218
    },
    {
     "el": "C",
     "x": 3.561,
     "y": 0.673,
     "z": 1.083
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     2
    ],
    [
     2,
     4,
     1
    ],
    [
     4,
     5,
     2
    ],
    [
     5,
     6,
     2
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     1
    ],
    [
     8,
     9,
     2
    ],
    [
     9,
     10,
     2
    ],
    [
     10,
     11,
     1
    ],
    [
     10,
     12,
     2
    ],
    [
     12,
     13,
     2
    ],
    [
     13,
     14,
     2
    ],
    [
     14,
     15,
     2
    ],
    [
     15,
     16,
     1
    ],
    [
     16,
     17,
     1
    ],
    [
     17,
     18,
     1
    ],
    [
     18,
     19,
     1
    ],
    [
     19,
     20,
     1
    ],
    [
     18,
     21,
     1
    ],
    [
     21,
     22,
     1
    ],
    [
     21,
     23,
     1
    ],
    [
     23,
     24,
     1
    ],
    [
     15,
     25,
     2
    ],
    [
     25,
     26,
     2
    ],
    [
     7,
     27,
     2
    ],
    [
     27,
     4,
     2
    ],
    [
     26,
     8,
     2
    ],
    [
     25,
     12,
     2
    ],
    [
     23,
     16,
     1
    ]
   ]
  },
  "IIDJRNMFWXDHID-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "O",
     "x": -0.732,
     "y": -1.955,
     "z": -2.375
    },
    {
     "el": "P",
     "x": -1.243,
     "y": -1.37,
     "z": -1.096
    },
    {
     "el": "O",
     "x": -2.834,
     "y": -1.528,
     "z": -0.934
    },
    {
     "el": "O",
     "x": -0.721,
     "y": -2.129,
     "z": 0.205
    },
    {
     "el": "C",
     "x": -0.906,
     "y": 0.412,
     "z": -0.939
    },
    {
     "el": "O",
     "x": -1.628,
     "y": 0.999,
     "z": -2.083
    },
    {
     "el": "C",
     "x": 0.566,
     "y": 0.772,
     "z": -1.186
    },
    {
     "el": "C",
     "x": 1.548,
     "y": 0.342,
     "z": -0.136
    },
    {
     "el": "C",
     "x": 1.879,
     "y": 1.178,
     "z": 0.934
    },
    {
     "el": "C",
     "x": 2.802,
     "y": 0.751,
     "z": 1.885
    },
    {
     "el": "C",
     "x": 3.373,
     "y": -0.5,
     "z": 1.73
    },
    {
     "el": "N",
     "x": 3.089,
     "y": -1.332,
     "z": 0.707
    },
    {
     "el": "C",
     "x": 2.188,
     "y": -0.894,
     "z": -0.201
    },
    {
     "el": "P",
     "x": -1.608,
     "y": 1.237,
     "z": 0.509
    },
    {
     "el": "O",
     "x": -1.436,
     "y": 2.713,
     "z": 0.662
    },
    {
     "el": "O",
     "x": -3.174,
     "y": 0.84,
     "z": 0.483
    },
    {
     "el": "O",
     "x": -1.161,
     "y": 0.465,
     "z": 1.835
    }
   ],
   "bonds": [
    [
     0,
     1,
     2
    ],
    [
     1,
     2,
     1
    ],
    [
     1,
     3,
     1
    ],
    [
     1,
     4,
     1
    ],
    [
     4,
     5,
     1
    ],
    [
     4,
     6,
     1
    ],
    [
     6,
     7,
     1
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     2
    ],
    [
     9,
     10,
     2
    ],
    [
     10,
     11,
     2
    ],
    [
     11,
     12,
     2
    ],
    [
     4,
     13,
     1
    ],
    [
     13,
     14,
     2
    ],
    [
     13,
     15,
     1
    ],
    [
     13,
     16,
     1
    ],
    [
     12,
     7,
     2
    ]
   ]
  },
  "JUQLTPCYUFPYKE-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 4.305,
     "y": 2.107,
     "z": -2.165
    },
    {
     "el": "C",
     "x": 4.837,
     "y": 1.65,
     "z": -0.83
    },
    {
     "el": "N",
     "x": 6.138,
     "y": 2.047,
     "z": -0.608
    },
    {
     "el": "C",
     "x": 6.668,
     "y": 1.673,
     "z": 0.503
    },
    {
     "el": "S",
     "x": 8.307,
     "y": 2.057,
     "z": 1.004
    },
    {
     "el": "C",
     "x": 8.084,
     "y": 1.181,
     "z": 2.494
    },
    {
     "el": "C",
     "x": 6.857,
     "y": 0.655,
     "z": 2.573
    },
    {
     "el": "N",
     "x": 6.063,
     "y": 0.92,
     "z": 1.477
    },
    {
     "el": "C",
     "x": 4.77,
     "y": 0.49,
     "z": 1.321
    },
    {
     "el": "O",
     "x": 4.163,
     "y": -0.191,
     "z": 2.146
    },
    {
     "el": "C",
     "x": 4.116,
     "y": 0.909,
     "z": 0.04
    },
    {
     "el": "C",
     "x": 2.679,
     "y": 0.478,
     "z": -0.128
    },
    {
     "el": "C",
     "x": 2.58,
     "y": -0.961,
     "z": -0.667
    },
    {
     "el": "N",
     "x": 1.227,
     "y": -1.484,
     "z": -0.885
    },
    {
     "el": "C",
     "x": 0.508,
     "y": -1.777,
     "z": 0.362
    },
    {
     "el": "C",
     "x": -0.98,
     "y": -2.081,
     "z": 0.118
    },
    {
     "el": "C",
     "x": -1.704,
     "y": -0.889,
     "z": -0.501
    },
    {
     "el": "C",
     "x": -3.038,
     "y": -0.663,
     "z": -0.363
    },
    {
     "el": "C",
     "x": -3.886,
     "y": -1.645,
     "z": 0.358
    },
    {
     "el": "C",
     "x": -4.432,
     "y": -1.315,
     "z": 1.607
    },
    {
     "el": "C",
     "x": -5.242,
     "y": -2.229,
     "z": 2.284
    },
    {
     "el": "C",
     "x": -5.508,
     "y": -3.466,
     "z": 1.709
    },
    {
     "el": "F",
     "x": -6.285,
     "y": -4.342,
     "z": 2.359
    },
    {
     "el": "C",
     "x": -4.981,
     "y": -3.809,
     "z": 0.469
    },
    {
     "el": "C",
     "x": -4.171,
     "y": -2.897,
     "z": -0.21
    },
    {
     "el": "C",
     "x": -3.642,
     "y": 0.568,
     "z": -0.933
    },
    {
     "el": "C",
     "x": -3.397,
     "y": 1.821,
     "z": -0.348
    },
    {
     "el": "C",
     "x": -3.979,
     "y": 2.971,
     "z": -0.883
    },
    {
     "el": "C",
     "x": -4.806,
     "y": 2.866,
     "z": -1.996
    },
    {
     "el": "F",
     "x": -5.363,
     "y": 3.971,
     "z": -2.508
    },
    {
     "el": "C",
     "x": -5.066,
     "y": 1.633,
     "z": -2.583
    },
    {
     "el": "C",
     "x": -4.486,
     "y": 0.481,
     "z": -2.049
    },
    {
     "el": "C",
     "x": -0.767,
     "y": 0.019,
     "z": -1.289
    },
    {
     "el": "C",
     "x": 0.43,
     "y": -0.749,
     "z": -1.875
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     2
    ],
    [
     2,
     3,
     2
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     2
    ],
    [
     5,
     6,
     2
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     2
    ],
    [
     8,
     10,
     2
    ],
    [
     10,
     11,
     1
    ],
    [
     11,
     12,
     1
    ],
    [
     12,
     13,
     1
    ],
    [
     13,
     14,
     1
    ],
    [
     14,
     15,
     1
    ],
    [
     15,
     16,
     1
    ],
    [
     16,
     17,
     2
    ],
    [
     17,
     18,
     1
    ],
    [
     18,
     19,
     2
    ],
    [
     19,
     20,
     2
    ],
    [
     20,
     21,
     2
    ],
    [
     21,
     22,
     1
    ],
    [
     21,
     23,
     2
    ],
    [
     23,
     24,
     2
    ],
    [
     17,
     25,
     1
    ],
    [
     25,
     26,
     2
    ],
    [
     26,
     27,
     2
    ],
    [
     27,
     28,
     2
    ],
    [
     28,
     29,
     1
    ],
    [
     28,
     30,
     2
    ],
    [
     30,
     31,
     2
    ],
    [
     16,
     32,
     1
    ],
    [
     32,
     33,
     1
    ],
    [
     10,
     1,
     2
    ],
    [
     33,
     13,
     1
    ],
    [
     7,
     3,
     2
    ],
    [
     24,
     18,
     2
    ],
    [
     31,
     25,
     2
    ]
   ]
  },
  "BNRNXUUZRGQAQC-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": -1.522,
     "y": 5.416,
     "z": -1.782
    },
    {
     "el": "C",
     "x": -2.025,
     "y": 4.075,
     "z": -2.291
    },
    {
     "el": "C",
     "x": -2.866,
     "y": 3.357,
     "z": -1.235
    },
    {
     "el": "C",
     "x": -3.342,
     "y": 2.028,
     "z": -1.709
    },
    {
     "el": "N",
     "x": -4.535,
     "y": 1.895,
     "z": -2.32
    },
    {
     "el": "N",
     "x": -4.612,
     "y": 0.572,
     "z": -2.609
    },
    {
     "el": "C",
     "x": -5.772,
     "y": 0.05,
     "z": -3.291
    },
    {
     "el": "C",
     "x": -3.521,
     "y": -0.127,
     "z": -2.199
    },
    {
     "el": "C",
     "x": -3.195,
     "y": -1.502,
     "z": -2.298
    },
    {
     "el": "O",
     "x": -3.902,
     "y": -2.375,
     "z": -2.787
    },
    {
     "el": "N",
     "x": -1.959,
     "y": -1.762,
     "z": -1.752
    },
    {
     "el": "C",
     "x": -1.148,
     "y": -0.804,
     "z": -1.151
    },
    {
     "el": "C",
     "x": 0.158,
     "y": -1.288,
     "z": -0.593
    },
    {
     "el": "C",
     "x": 1.15,
     "y": -0.325,
     "z": -0.346
    },
    {
     "el": "C",
     "x": 2.383,
     "y": -0.712,
     "z": 0.187
    },
    {
     "el": "S",
     "x": 3.651,
     "y": 0.497,
     "z": 0.484
    },
    {
     "el": "O",
     "x": 4.9,
     "y": -0.09,
     "z": 0.047
    },
    {
     "el": "O",
     "x": 3.201,
     "y": 1.773,
     "z": -0.029
    },
    {
     "el": "N",
     "x": 3.674,
     "y": 0.593,
     "z": 2.188
    },
    {
     "el": "C",
     "x": 2.436,
     "y": 1.169,
     "z": 2.807
    },
    {
     "el": "C",
     "x": 2.522,
     "y": 1.078,
     "z": 4.345
    },
    {
     "el": "N",
     "x": 3.708,
     "y": 1.776,
     "z": 4.881
    },
    {
     "el": "C",
     "x": 3.777,
     "y": 1.638,
     "z": 6.335
    },
    {
     "el": "C",
     "x": 4.929,
     "y": 1.239,
     "z": 4.245
    },
    {
     "el": "C",
     "x": 4.877,
     "y": 1.324,
     "z": 2.707
    },
    {
     "el": "C",
     "x": 2.655,
     "y": -2.054,
     "z": 0.458
    },
    {
     "el": "C",
     "x": 1.673,
     "y": -3.016,
     "z": 0.218
    },
    {
     "el": "C",
     "x": 0.42,
     "y": -2.637,
     "z": -0.283
    },
    {
     "el": "O",
     "x": -0.538,
     "y": -3.587,
     "z": -0.535
    },
    {
     "el": "C",
     "x": -0.836,
     "y": -4.403,
     "z": 0.607
    },
    {
     "el": "C",
     "x": -2.191,
     "y": -5.048,
     "z": 0.377
    },
    {
     "el": "N",
     "x": -1.457,
     "y": 0.461,
     "z": -1.059
    },
    {
     "el": "C",
     "x": -2.694,
     "y": 0.786,
     "z": -1.616
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     1
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     2
    ],
    [
     5,
     6,
     1
    ],
    [
     5,
     7,
     2
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     2
    ],
    [
     8,
     10,
     2
    ],
    [
     10,
     11,
     2
    ],
    [
     11,
     12,
     1
    ],
    [
     12,
     13,
     2
    ],
    [
     13,
     14,
     2
    ],
    [
     14,
     15,
     1
    ],
    [
     15,
     16,
     2
    ],
    [
     15,
     17,
     2
    ],
    [
     15,
     18,
     1
    ],
    [
     18,
     19,
     1
    ],
    [
     19,
     20,
     1
    ],
    [
     20,
     21,
     1
    ],
    [
     21,
     22,
     1
    ],
    [
     21,
     23,
     1
    ],
    [
     23,
     24,
     1
    ],
    [
     14,
     25,
     2
    ],
    [
     25,
     26,
     2
    ],
    [
     26,
     27,
     2
    ],
    [
     27,
     28,
     1
    ],
    [
     28,
     29,
     1
    ],
    [
     29,
     30,
     1
    ],
    [
     11,
     31,
     2
    ],
    [
     31,
     32,
     2
    ],
    [
     32,
     3,
     2
    ],
    [
     32,
     7,
     2
    ],
    [
     27,
     12,
     2
    ],
    [
     24,
     18,
     1
    ]
   ]
  },
  "KQKPFRSPSRPDEB-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 4.894,
     "y": 2.373,
     "z": -0.574
    },
    {
     "el": "N",
     "x": 4.791,
     "y": 1.32,
     "z": 0.437
    },
    {
     "el": "S",
     "x": 3.239,
     "y": 0.822,
     "z": 0.89
    },
    {
     "el": "O",
     "x": 2.359,
     "y": 1.953,
     "z": 0.694
    },
    {
     "el": "O",
     "x": 3.424,
     "y": 0.21,
     "z": 2.189
    },
    {
     "el": "C",
     "x": 2.913,
     "y": -0.455,
     "z": -0.335
    },
    {
     "el": "C",
     "x": 1.551,
     "y": -1.048,
     "z": -0.083
    },
    {
     "el": "C",
     "x": 1.398,
     "y": -2.121,
     "z": 0.803
    },
    {
     "el": "C",
     "x": 0.144,
     "y": -2.685,
     "z": 1.056
    },
    {
     "el": "C",
     "x": -0.961,
     "y": -2.138,
     "z": 0.397
    },
    {
     "el": "N",
     "x": -2.288,
     "y": -2.489,
     "z": 0.456
    },
    {
     "el": "C",
     "x": -3.029,
     "y": -1.681,
     "z": -0.363
    },
    {
     "el": "C",
     "x": -2.18,
     "y": -0.764,
     "z": -0.955
    },
    {
     "el": "C",
     "x": -2.578,
     "y": 0.305,
     "z": -1.925
    },
    {
     "el": "C",
     "x": -2.4,
     "y": 1.758,
     "z": -1.437
    },
    {
     "el": "N",
     "x": -3.27,
     "y": 2.296,
     "z": -0.378
    },
    {
     "el": "C",
     "x": -4.689,
     "y": 2.065,
     "z": -0.616
    },
    {
     "el": "C",
     "x": -2.878,
     "y": 1.858,
     "z": 0.958
    },
    {
     "el": "C",
     "x": -0.859,
     "y": -1.064,
     "z": -0.486
    },
    {
     "el": "C",
     "x": 0.419,
     "y": -0.516,
     "z": -0.729
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     2
    ],
    [
     2,
     4,
     2
    ],
    [
     2,
     5,
     1
    ],
    [
     5,
     6,
     1
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     2
    ],
    [
     9,
     10,
     2
    ],
    [
     10,
     11,
     2
    ],
    [
     11,
     12,
     2
    ],
    [
     12,
     13,
     1
    ],
    [
     13,
     14,
     1
    ],
    [
     14,
     15,
     1
    ],
    [
     15,
     16,
     1
    ],
    [
     15,
     17,
     1
    ],
    [
     12,
     18,
     2
    ],
    [
     18,
     19,
     2
    ],
    [
     19,
     6,
     2
    ],
    [
     18,
     9,
     2
    ]
   ]
  },
  "XFALPSLJIHVRKE-GFCCVEGCSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 8.854,
     "y": 0.162,
     "z": 0.166
    },
    {
     "el": "N",
     "x": 7.536,
     "y": -0.317,
     "z": -0.152
    },
    {
     "el": "N",
     "x": 7.35,
     "y": -1.384,
     "z": -0.937
    },
    {
     "el": "N",
     "x": 6.033,
     "y": -1.506,
     "z": -1.028
    },
    {
     "el": "C",
     "x": 5.481,
     "y": -0.482,
     "z": -0.287
    },
    {
     "el": "C",
     "x": 4.037,
     "y": -0.286,
     "z": -0.151
    },
    {
     "el": "C",
     "x": 3.527,
     "y": 0.766,
     "z": 0.604
    },
    {
     "el": "C",
     "x": 2.142,
     "y": 0.92,
     "z": 0.707
    },
    {
     "el": "C",
     "x": 1.277,
     "y": 0.027,
     "z": 0.062
    },
    {
     "el": "C",
     "x": -0.187,
     "y": 0.165,
     "z": 0.143
    },
    {
     "el": "C",
     "x": -0.811,
     "y": 1.408,
     "z": -0.029
    },
    {
     "el": "C",
     "x": -2.207,
     "y": 1.544,
     "z": 0.048
    },
    {
     "el": "C",
     "x": -3.035,
     "y": 0.444,
     "z": 0.301
    },
    {
     "el": "N",
     "x": -4.447,
     "y": 0.567,
     "z": 0.378
    },
    {
     "el": "C",
     "x": -5.323,
     "y": -0.546,
     "z": 0.608
    },
    {
     "el": "C",
     "x": -6.695,
     "y": 0.038,
     "z": 0.35
    },
    {
     "el": "C",
     "x": -7.206,
     "y": -0.234,
     "z": -1.065
    },
    {
     "el": "O",
     "x": -7.413,
     "y": -1.628,
     "z": -1.255
    },
    {
     "el": "O",
     "x": -6.523,
     "y": 1.446,
     "z": 0.533
    },
    {
     "el": "C",
     "x": -5.188,
     "y": 1.741,
     "z": 0.403
    },
    {
     "el": "O",
     "x": -4.798,
     "y": 2.895,
     "z": 0.34
    },
    {
     "el": "C",
     "x": -2.416,
     "y": -0.8,
     "z": 0.468
    },
    {
     "el": "C",
     "x": -1.026,
     "y": -0.928,
     "z": 0.39
    },
    {
     "el": "F",
     "x": -0.503,
     "y": -2.15,
     "z": 0.574
    },
    {
     "el": "C",
     "x": 1.889,
     "y": -0.995,
     "z": -0.664
    },
    {
     "el": "N",
     "x": 3.229,
     "y": -1.169,
     "z": -0.788
    },
    {
     "el": "N",
     "x": 6.424,
     "y": 0.301,
     "z": 0.281
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     2
    ],
    [
     2,
     3,
     2
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     2
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     1
    ],
    [
     9,
     10,
     2
    ],
    [
     10,
     11,
     2
    ],
    [
     11,
     12,
     2
    ],
    [
     12,
     13,
     1
    ],
    [
     13,
     14,
     1
    ],
    [
     14,
     15,
     1
    ],
    [
     15,
     16,
     1
    ],
    [
     16,
     17,
     1
    ],
    [
     15,
     18,
     1
    ],
    [
     18,
     19,
     1
    ],
    [
     19,
     20,
     2
    ],
    [
     12,
     21,
     2
    ],
    [
     21,
     22,
     2
    ],
    [
     22,
     23,
     1
    ],
    [
     8,
     24,
     2
    ],
    [
     24,
     25,
     2
    ],
    [
     4,
     26,
     2
    ],
    [
     26,
     1,
     2
    ],
    [
     25,
     5,
     2
    ],
    [
     22,
     9,
     2
    ],
    [
     19,
     13,
     1
    ]
   ]
  },
  "WFWLQNSHRPWKFK-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "O",
     "x": 3.646,
     "y": 0.295,
     "z": 0.945
    },
    {
     "el": "C",
     "x": 2.498,
     "y": 0.188,
     "z": 0.531
    },
    {
     "el": "N",
     "x": 1.426,
     "y": 0.741,
     "z": 1.18
    },
    {
     "el": "C",
     "x": 0.106,
     "y": 0.668,
     "z": 0.799
    },
    {
     "el": "O",
     "x": -0.744,
     "y": 1.196,
     "z": 1.511
    },
    {
     "el": "N",
     "x": -0.142,
     "y": 0.001,
     "z": -0.399
    },
    {
     "el": "C",
     "x": -1.511,
     "y": -0.209,
     "z": -0.871
    },
    {
     "el": "C",
     "x": -2.465,
     "y": 0.983,
     "z": -0.829
    },
    {
     "el": "C",
     "x": -3.481,
     "y": 0.605,
     "z": 0.224
    },
    {
     "el": "C",
     "x": -3.442,
     "y": -0.905,
     "z": 0.201
    },
    {
     "el": "O",
     "x": -2.097,
     "y": -1.276,
     "z": -0.114
    },
    {
     "el": "C",
     "x": 0.889,
     "y": -0.611,
     "z": -1.1
    },
    {
     "el": "C",
     "x": 2.157,
     "y": -0.544,
     "z": -0.7
    },
    {
     "el": "F",
     "x": 3.16,
     "y": -1.134,
     "z": -1.377
    }
   ],
   "bonds": [
    [
     0,
     1,
     2
    ],
    [
     1,
     2,
     2
    ],
    [
     2,
     3,
     2
    ],
    [
     3,
     4,
     2
    ],
    [
     3,
     5,
     2
    ],
    [
     5,
     6,
     1
    ],
    [
     6,
     7,
     1
    ],
    [
     7,
     8,
     1
    ],
    [
     8,
     9,
     1
    ],
    [
     9,
     10,
     1
    ],
    [
     5,
     11,
     2
    ],
    [
     11,
     12,
     2
    ],
    [
     12,
     13,
     1
    ],
    [
     12,
     1,
     2
    ],
    [
     10,
     6,
     1
    ]
   ]
  },
  "IUJDSEJGGMCXSG-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 4.379,
     "y": -0.733,
     "z": -0.145
    },
    {
     "el": "C",
     "x": 2.906,
     "y": -0.991,
     "z": -0.431
    },
    {
     "el": "C",
     "x": 2.232,
     "y": 0.249,
     "z": -1.031
    },
    {
     "el": "C",
     "x": 0.694,
     "y": 0.171,
     "z": -1.245
    },
    {
     "el": "C",
     "x": 0.281,
     "y": -1.212,
     "z": -1.777
    },
    {
     "el": "C",
     "x": -0.171,
     "y": 0.711,
     "z": -0.039
    },
    {
     "el": "C",
     "x": 0.167,
     "y": 2.193,
     "z": 0.342
    },
    {
     "el": "C",
     "x": 0.346,
     "y": 3.188,
     "z": -0.803
    },
    {
     "el": "C",
     "x": -1.651,
     "y": 0.661,
     "z": -0.439
    },
    {
     "el": "O",
     "x": -2.202,
     "y": 1.507,
     "z": -1.139
    },
    {
     "el": "N",
     "x": -2.367,
     "y": -0.439,
     "z": -0.046
    },
    {
     "el": "C",
     "x": -1.96,
     "y": -1.383,
     "z": 0.842
    },
    {
     "el": "S",
     "x": -2.949,
     "y": -2.646,
     "z": 1.274
    },
    {
     "el": "N",
     "x": -0.724,
     "y": -1.238,
     "z": 1.381
    },
    {
     "el": "C",
     "x": 0.071,
     "y": -0.137,
     "z": 1.213
    },
    {
     "el": "O",
     "x": 0.948,
     "y": 0.097,
     "z": 2.043
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     1
    ],
    [
     3,
     4,
     1
    ],
    [
     3,
     5,
     1
    ],
    [
     5,
     6,
     1
    ],
    [
     6,
     7,
     1
    ],
    [
     5,
     8,
     1
    ],
    [
     8,
     9,
     2
    ],
    [
     8,
     10,
     1
    ],
    [
     10,
     11,
     1
    ],
    [
     11,
     12,
     2
    ],
    [
     11,
     13,
     1
    ],
    [
     13,
     14,
     1
    ],
    [
     14,
     15,
     2
    ],
    [
     14,
     5,
     1
    ]
   ]
  },
  "YEZNLOUZAIOMLT-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 1.704,
     "y": 1.636,
     "z": 1.56
    },
    {
     "el": "C",
     "x": 2.169,
     "y": 0.514,
     "z": 0.668
    },
    {
     "el": "C",
     "x": 3.433,
     "y": -0.076,
     "z": 0.86
    },
    {
     "el": "Cl",
     "x": 4.497,
     "y": 0.443,
     "z": 2.122
    },
    {
     "el": "C",
     "x": 3.876,
     "y": -1.116,
     "z": 0.037
    },
    {
     "el": "C",
     "x": 3.062,
     "y": -1.595,
     "z": -0.983
    },
    {
     "el": "C",
     "x": 1.801,
     "y": -1.036,
     "z": -1.177
    },
    {
     "el": "C",
     "x": 1.346,
     "y": 0.016,
     "z": -0.365
    },
    {
     "el": "N",
     "x": 0.031,
     "y": 0.506,
     "z": -0.564
    },
    {
     "el": "C",
     "x": -1.148,
     "y": -0.031,
     "z": 0.036
    },
    {
     "el": "C",
     "x": -1.075,
     "y": -0.74,
     "z": 1.249
    },
    {
     "el": "C",
     "x": -2.226,
     "y": -1.186,
     "z": 1.904
    },
    {
     "el": "C",
     "x": -3.481,
     "y": -0.914,
     "z": 1.373
    },
    {
     "el": "C",
     "x": -3.585,
     "y": -0.195,
     "z": 0.184
    },
    {
     "el": "C",
     "x": -2.431,
     "y": 0.249,
     "z": -0.488
    },
    {
     "el": "C",
     "x": -2.664,
     "y": 0.996,
     "z": -1.751
    },
    {
     "el": "O",
     "x": -3.713,
     "y": 1.512,
     "z": -2.091
    },
    {
     "el": "O",
     "x": -1.594,
     "y": 1.016,
     "z": -2.573
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     2
    ],
    [
     2,
     3,
     1
    ],
    [
     2,
     4,
     2
    ],
    [
     4,
     5,
     2
    ],
    [
     5,
     6,
     2
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     1
    ],
    [
     8,
     9,
     1
    ],
    [
     9,
     10,
     2
    ],
    [
     10,
     11,
     2
    ],
    [
     11,
     12,
     2
    ],
    [
     12,
     13,
     2
    ],
    [
     13,
     14,
     2
    ],
    [
     14,
     15,
     1
    ],
    [
     15,
     16,
     2
    ],
    [
     15,
     17,
     1
    ],
    [
     7,
     1,
     2
    ],
    [
     14,
     9,
     2
    ]
   ]
  },
  "LIRYPHYGHXZJBZ-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 8.47,
     "y": 0.292,
     "z": 1.402
    },
    {
     "el": "C",
     "x": 7.584,
     "y": -0.132,
     "z": 0.257
    },
    {
     "el": "O",
     "x": 8.059,
     "y": -0.67,
     "z": -0.737
    },
    {
     "el": "N",
     "x": 6.249,
     "y": 0.13,
     "z": 0.504
    },
    {
     "el": "C",
     "x": 5.152,
     "y": -0.117,
     "z": -0.347
    },
    {
     "el": "C",
     "x": 5.265,
     "y": -0.657,
     "z": -1.627
    },
    {
     "el": "C",
     "x": 4.128,
     "y": -0.858,
     "z": -2.411
    },
    {
     "el": "C",
     "x": 2.866,
     "y": -0.524,
     "z": -1.919
    },
    {
     "el": "C",
     "x": 2.72,
     "y": 0.011,
     "z": -0.629
    },
    {
     "el": "N",
     "x": 1.398,
     "y": 0.365,
     "z": -0.139
    },
    {
     "el": "C",
     "x": 1.275,
     "y": 1.665,
     "z": 0.401
    },
    {
     "el": "O",
     "x": 2.238,
     "y": 2.313,
     "z": 0.826
    },
    {
     "el": "N",
     "x": -0.001,
     "y": 2.235,
     "z": 0.394
    },
    {
     "el": "C",
     "x": -0.135,
     "y": 3.597,
     "z": 0.906
    },
    {
     "el": "C",
     "x": -0.755,
     "y": 4.718,
     "z": 0.1
    },
    {
     "el": "C",
     "x": 0.709,
     "y": 4.745,
     "z": 0.395
    },
    {
     "el": "C",
     "x": -1.138,
     "y": 1.626,
     "z": -0.108
    },
    {
     "el": "O",
     "x": -2.208,
     "y": 2.225,
     "z": -0.252
    },
    {
     "el": "C",
     "x": -1.022,
     "y": 0.183,
     "z": -0.468
    },
    {
     "el": "C",
     "x": -2.151,
     "y": -0.506,
     "z": -0.798
    },
    {
     "el": "N",
     "x": -3.426,
     "y": 0.086,
     "z": -0.862
    },
    {
     "el": "C",
     "x": -4.47,
     "y": -0.254,
     "z": 0.054
    },
    {
     "el": "C",
     "x": -5.784,
     "y": 0.067,
     "z": -0.314
    },
    {
     "el": "C",
     "x": -6.853,
     "y": -0.189,
     "z": 0.551
    },
    {
     "el": "C",
     "x": -6.612,
     "y": -0.748,
     "z": 1.805
    },
    {
     "el": "I",
     "x": -8.2,
     "y": -1.125,
     "z": 3.091
    },
    {
     "el": "C",
     "x": -5.312,
     "y": -1.043,
     "z": 2.206
    },
    {
     "el": "C",
     "x": -4.254,
     "y": -0.785,
     "z": 1.337
    },
    {
     "el": "F",
     "x": -3.01,
     "y": -1.041,
     "z": 1.773
    },
    {
     "el": "N",
     "x": -2.016,
     "y": -1.865,
     "z": -1.103
    },
    {
     "el": "C",
     "x": -3.158,
     "y": -2.617,
     "z": -1.616
    },
    {
     "el": "C",
     "x": -0.851,
     "y": -2.58,
     "z": -0.889
    },
    {
     "el": "O",
     "x": -0.755,
     "y": -3.793,
     "z": -1.074
    },
    {
     "el": "C",
     "x": 0.347,
     "y": -1.808,
     "z": -0.435
    },
    {
     "el": "C",
     "x": 1.495,
     "y": -2.701,
     "z": -0.038
    },
    {
     "el": "C",
     "x": 0.281,
     "y": -0.456,
     "z": -0.38
    },
    {
     "el": "C",
     "x": 3.878,
     "y": 0.212,
     "z": 0.142
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     2
    ],
    [
     1,
     3,
     1
    ],
    [
     3,
     4,
     1
    ],
    [
     4,
     5,
     2
    ],
    [
     5,
     6,
     2
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     1
    ],
    [
     9,
     10,
     2
    ],
    [
     10,
     11,
     2
    ],
    [
     10,
     12,
     2
    ],
    [
     12,
     13,
     1
    ],
    [
     13,
     14,
     1
    ],
    [
     14,
     15,
     1
    ],
    [
     12,
     16,
     2
    ],
    [
     16,
     17,
     2
    ],
    [
     16,
     18,
     2
    ],
    [
     18,
     19,
     2
    ],
    [
     19,
     20,
     1
    ],
    [
     20,
     21,
     1
    ],
    [
     21,
     22,
     2
    ],
    [
     22,
     23,
     2
    ],
    [
     23,
     24,
     2
    ],
    [
     24,
     25,
     1
    ],
    [
     24,
     26,
     2
    ],
    [
     26,
     27,
     2
    ],
    [
     27,
     28,
     1
    ],
    [
     19,
     29,
     2
    ],
    [
     29,
     30,
     1
    ],
    [
     29,
     31,
     2
    ],
    [
     31,
     32,
     2
    ],
    [
     31,
     33,
     2
    ],
    [
     33,
     34,
     1
    ],
    [
     33,
     35,
     2
    ],
    [
     8,
     36,
     2
    ],
    [
     36,
     4,
     2
    ],
    [
     35,
     9,
     2
    ],
    [
     15,
     13,
     1
    ],
    [
     35,
     18,
     2
    ],
    [
     27,
     21,
     2
    ]
   ]
  },
  "ZSCDBOWYZJWBIY-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 1.598,
     "y": 0.245,
     "z": -2.335
    },
    {
     "el": "C",
     "x": 2.014,
     "y": 0.077,
     "z": -0.868
    },
    {
     "el": "C",
     "x": 3.478,
     "y": -0.41,
     "z": -0.752
    },
    {
     "el": "N",
     "x": 4.478,
     "y": 0.446,
     "z": -1.415
    },
    {
     "el": "C",
     "x": 4.587,
     "y": 1.761,
     "z": -0.779
    },
    {
     "el": "C",
     "x": 5.787,
     "y": -0.213,
     "z": -1.417
    },
    {
     "el": "C",
     "x": 1.095,
     "y": -0.948,
     "z": -0.154
    },
    {
     "el": "N",
     "x": -0.283,
     "y": -0.446,
     "z": 0.076
    },
    {
     "el": "C",
     "x": -0.392,
     "y": 0.75,
     "z": 0.831
    },
    {
     "el": "C",
     "x": 0.377,
     "y": 0.983,
     "z": 1.984
    },
    {
     "el": "C",
     "x": 0.266,
     "y": 2.178,
     "z": 2.699
    },
    {
     "el": "C",
     "x": -0.62,
     "y": 3.162,
     "z": 2.276
    },
    {
     "el": "C",
     "x": -1.401,
     "y": 2.947,
     "z": 1.143
    },
    {
     "el": "C",
     "x": -1.294,
     "y": 1.747,
     "z": 0.423
    },
    {
     "el": "C",
     "x": -2.144,
     "y": 1.508,
     "z": -0.794
    },
    {
     "el": "C",
     "x": -3.171,
     "y": 0.414,
     "z": -0.531
    },
    {
     "el": "C",
     "x": -2.683,
     "y": -1.003,
     "z": -0.287
    },
    {
     "el": "C",
     "x": -3.697,
     "y": -1.991,
     "z": -0.333
    },
    {
     "el": "C",
     "x": -3.42,
     "y": -3.337,
     "z": -0.122
    },
    {
     "el": "C",
     "x": -2.121,
     "y": -3.724,
     "z": 0.154
    },
    {
     "el": "C",
     "x": -1.109,
     "y": -2.762,
     "z": 0.213
    },
    {
     "el": "C",
     "x": -1.348,
     "y": -1.385,
     "z": -0.014
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     1
    ],
    [
     3,
     4,
     1
    ],
    [
     3,
     5,
     1
    ],
    [
     1,
     6,
     1
    ],
    [
     6,
     7,
     1
    ],
    [
     7,
     8,
     1
    ],
    [
     8,
     9,
     2
    ],
    [
     9,
     10,
     2
    ],
    [
     10,
     11,
     2
    ],
    [
     11,
     12,
     2
    ],
    [
     12,
     13,
     2
    ],
    [
     13,
     14,
     1
    ],
    [
     14,
     15,
     1
    ],
    [
     15,
     16,
     1
    ],
    [
     16,
     17,
     2
    ],
    [
     17,
     18,
     2
    ],
    [
     18,
     19,
     2
    ],
    [
     19,
     20,
     2
    ],
    [
     20,
     21,
     2
    ],
    [
     21,
     7,
     1
    ],
    [
     13,
     8,
     2
    ],
    [
     21,
     16,
     2
    ]
   ]
  },
  "SECKRCOLJRRGGV-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": -0.649,
     "y": -4.561,
     "z": -1.236
    },
    {
     "el": "C",
     "x": -1.504,
     "y": -3.374,
     "z": -1.651
    },
    {
     "el": "C",
     "x": -2.614,
     "y": -3.102,
     "z": -0.636
    },
    {
     "el": "C",
     "x": -3.44,
     "y": -1.924,
     "z": -1.027
    },
    {
     "el": "N",
     "x": -4.615,
     "y": -1.954,
     "z": -1.633
    },
    {
     "el": "C",
     "x": -4.99,
     "y": -0.637,
     "z": -1.782
    },
    {
     "el": "C",
     "x": -6.271,
     "y": -0.279,
     "z": -2.431
    },
    {
     "el": "C",
     "x": -4.022,
     "y": 0.191,
     "z": -1.259
    },
    {
     "el": "C",
     "x": -3.882,
     "y": 1.598,
     "z": -1.148
    },
    {
     "el": "O",
     "x": -4.688,
     "y": 2.432,
     "z": -1.545
    },
    {
     "el": "N",
     "x": -2.709,
     "y": 1.962,
     "z": -0.536
    },
    {
     "el": "C",
     "x": -1.755,
     "y": 1.071,
     "z": -0.087
    },
    {
     "el": "C",
     "x": -0.512,
     "y": 1.641,
     "z": 0.541
    },
    {
     "el": "C",
     "x": 0.384,
     "y": 0.716,
     "z": 1.104
    },
    {
     "el": "C",
     "x": 1.578,
     "y": 1.149,
     "z": 1.681
    },
    {
     "el": "S",
     "x": 2.696,
     "y": -0.053,
     "z": 2.355
    },
    {
     "el": "O",
     "x": 3.994,
     "y": 0.57,
     "z": 2.51
    },
    {
     "el": "O",
     "x": 2.017,
     "y": -0.677,
     "z": 3.469
    },
    {
     "el": "N",
     "x": 2.829,
     "y": -1.19,
     "z": 1.097
    },
    {
     "el": "C",
     "x": 3.507,
     "y": -0.716,
     "z": -0.152
    },
    {
     "el": "C",
     "x": 4.928,
     "y": -1.294,
     "z": -0.279
    },
    {
     "el": "N",
     "x": 4.952,
     "y": -2.771,
     "z": -0.378
    },
    {
     "el": "C",
     "x": 6.245,
     "y": -3.332,
     "z": 0.038
    },
    {
     "el": "C",
     "x": 7.404,
     "y": -2.871,
     "z": -0.841
    },
    {
     "el": "C",
     "x": 3.83,
     "y": -3.374,
     "z": 0.376
    },
    {
     "el": "C",
     "x": 3.325,
     "y": -2.527,
     "z": 1.557
    },
    {
     "el": "C",
     "x": 1.899,
     "y": 2.503,
     "z": 1.715
    },
    {
     "el": "C",
     "x": 1.011,
     "y": 3.433,
     "z": 1.168
    },
    {
     "el": "C",
     "x": -0.195,
     "y": 3.019,
     "z": 0.577
    },
    {
     "el": "O",
     "x": -1.096,
     "y": 3.891,
     "z": 0.02
    },
    {
     "el": "C",
     "x": -0.789,
     "y": 5.287,
     "z": 0.031
    },
    {
     "el": "C",
     "x": -1.934,
     "y": 6.018,
     "z": -0.647
    },
    {
     "el": "N",
     "x": -1.893,
     "y": -0.218,
     "z": -0.19
    },
    {
     "el": "N",
     "x": -3.043,
     "y": -0.628,
     "z": -0.782
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     1
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     2
    ],
    [
     5,
     6,
     1
    ],
    [
     5,
     7,
     2
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     2
    ],
    [
     8,
     10,
     2
    ],
    [
     10,
     11,
     2
    ],
    [
     11,
     12,
     1
    ],
    [
     12,
     13,
     2
    ],
    [
     13,
     14,
     2
    ],
    [
     14,
     15,
     1
    ],
    [
     15,
     16,
     2
    ],
    [
     15,
     17,
     2
    ],
    [
     15,
     18,
     1
    ],
    [
     18,
     19,
     1
    ],
    [
     19,
     20,
     1
    ],
    [
     20,
     21,
     1
    ],
    [
     21,
     22,
     1
    ],
    [
     22,
     23,
     1
    ],
    [
     21,
     24,
     1
    ],
    [
     24,
     25,
     1
    ],
    [
     14,
     26,
     2
    ],
    [
     26,
     27,
     2
    ],
    [
     27,
     28,
     2
    ],
    [
     28,
     29,
     1
    ],
    [
     29,
     30,
     1
    ],
    [
     30,
     31,
     1
    ],
    [
     11,
     32,
     2
    ],
    [
     32,
     33,
     2
    ],
    [
     33,
     3,
     2
    ],
    [
     33,
     7,
     2
    ],
    [
     28,
     12,
     2
    ],
    [
     25,
     18,
     1
    ]
   ]
  },
  "PNVNVHUZROJLTJ-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 4.901,
     "y": -0.486,
     "z": 2.563
    },
    {
     "el": "O",
     "x": 4.437,
     "y": -0.838,
     "z": 1.266
    },
    {
     "el": "C",
     "x": 3.162,
     "y": -0.464,
     "z": 0.942
    },
    {
     "el": "C",
     "x": 2.273,
     "y": 0.221,
     "z": 1.768
    },
    {
     "el": "C",
     "x": 0.99,
     "y": 0.544,
     "z": 1.309
    },
    {
     "el": "C",
     "x": 0.576,
     "y": 0.19,
     "z": 0.015
    },
    {
     "el": "C",
     "x": -0.834,
     "y": 0.549,
     "z": -0.461
    },
    {
     "el": "C",
     "x": -0.795,
     "y": 1.477,
     "z": -1.725
    },
    {
     "el": "N",
     "x": -0.369,
     "y": 2.886,
     "z": -1.589
    },
    {
     "el": "C",
     "x": 1.071,
     "y": 3.057,
     "z": -1.445
    },
    {
     "el": "C",
     "x": -1.101,
     "y": 3.625,
     "z": -0.571
    },
    {
     "el": "C",
     "x": -1.741,
     "y": -0.728,
     "z": -0.696
    },
    {
     "el": "O",
     "x": -1.403,
     "y": -1.294,
     "z": -1.976
    },
    {
     "el": "C",
     "x": -1.514,
     "y": -1.817,
     "z": 0.391
    },
    {
     "el": "C",
     "x": -2.716,
     "y": -2.746,
     "z": 0.547
    },
    {
     "el": "C",
     "x": -3.956,
     "y": -1.984,
     "z": 1.014
    },
    {
     "el": "C",
     "x": -3.965,
     "y": -0.524,
     "z": 0.566
    },
    {
     "el": "C",
     "x": -3.249,
     "y": -0.343,
     "z": -0.768
    },
    {
     "el": "C",
     "x": 1.477,
     "y": -0.502,
     "z": -0.805
    },
    {
     "el": "C",
     "x": 2.756,
     "y": -0.823,
     "z": -0.343
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     2
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     2
    ],
    [
     5,
     6,
     1
    ],
    [
     6,
     7,
     1
    ],
    [
     7,
     8,
     1
    ],
    [
     8,
     9,
     1
    ],
    [
     8,
     10,
     1
    ],
    [
     6,
     11,
     1
    ],
    [
     11,
     12,
     1
    ],
    [
     11,
     13,
     1
    ],
    [
     13,
     14,
     1
    ],
    [
     14,
     15,
     1
    ],
    [
     15,
     16,
     1
    ],
    [
     16,
     17,
     1
    ],
    [
     5,
     18,
     2
    ],
    [
     18,
     19,
     2
    ],
    [
     19,
     2,
     2
    ],
    [
     17,
     11,
     1
    ]
   ]
  },
  "BPQMGSKTAYIVFO-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 7.544,
     "y": -0.309,
     "z": -1.178
    },
    {
     "el": "S",
     "x": 6.576,
     "y": 1.134,
     "z": -0.819
    },
    {
     "el": "O",
     "x": 7.143,
     "y": 1.788,
     "z": 0.344
    },
    {
     "el": "O",
     "x": 6.368,
     "y": 1.861,
     "z": -2.056
    },
    {
     "el": "C",
     "x": 5.003,
     "y": 0.465,
     "z": -0.331
    },
    {
     "el": "C",
     "x": 4.789,
     "y": 0.112,
     "z": 1.001
    },
    {
     "el": "C",
     "x": 3.545,
     "y": -0.395,
     "z": 1.381
    },
    {
     "el": "C",
     "x": 2.505,
     "y": -0.533,
     "z": 0.443
    },
    {
     "el": "C",
     "x": 1.223,
     "y": -1.09,
     "z": 0.962
    },
    {
     "el": "O",
     "x": 1.295,
     "y": -1.981,
     "z": 1.801
    },
    {
     "el": "N",
     "x": 0.07,
     "y": -0.504,
     "z": 0.478
    },
    {
     "el": "C",
     "x": -1.262,
     "y": -0.809,
     "z": 0.827
    },
    {
     "el": "C",
     "x": -1.623,
     "y": -1.755,
     "z": 1.781
    },
    {
     "el": "C",
     "x": -2.971,
     "y": -1.98,
     "z": 2.073
    },
    {
     "el": "C",
     "x": -3.974,
     "y": -1.267,
     "z": 1.407
    },
    {
     "el": "Cl",
     "x": -5.607,
     "y": -1.586,
     "z": 1.89
    },
    {
     "el": "C",
     "x": -3.645,
     "y": -0.319,
     "z": 0.424
    },
    {
     "el": "C",
     "x": -4.636,
     "y": 0.461,
     "z": -0.335
    },
    {
     "el": "C",
     "x": -5.66,
     "y": -0.13,
     "z": -1.074
    },
    {
     "el": "C",
     "x": -6.54,
     "y": 0.683,
     "z": -1.786
    },
    {
     "el": "C",
     "x": -6.371,
     "y": 2.06,
     "z": -1.754
    },
    {
     "el": "C",
     "x": -5.32,
     "y": 2.57,
     "z": -1.013
    },
    {
     "el": "N",
     "x": -4.448,
     "y": 1.806,
     "z": -0.318
    },
    {
     "el": "C",
     "x": -2.273,
     "y": -0.102,
     "z": 0.162
    },
    {
     "el": "C",
     "x": 2.735,
     "y": -0.169,
     "z": -0.893
    },
    {
     "el": "Cl",
     "x": 1.554,
     "y": -0.348,
     "z": -2.142
    },
    {
     "el": "C",
     "x": 3.982,
     "y": 0.338,
     "z": -1.277
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     2
    ],
    [
     1,
     3,
     2
    ],
    [
     1,
     4,
     1
    ],
    [
     4,
     5,
     2
    ],
    [
     5,
     6,
     2
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     1
    ],
    [
     8,
     9,
     2
    ],
    [
     8,
     10,
     1
    ],
    [
     10,
     11,
     1
    ],
    [
     11,
     12,
     2
    ],
    [
     12,
     13,
     2
    ],
    [
     13,
     14,
     2
    ],
    [
     14,
     15,
     1
    ],
    [
     14,
     16,
     2
    ],
    [
     16,
     17,
     1
    ],
    [
     17,
     18,
     2
    ],
    [
     18,
     19,
     2
    ],
    [
     19,
     20,
     2
    ],
    [
     20,
     21,
     2
    ],
    [
     21,
     22,
     2
    ],
    [
     16,
     23,
     2
    ],
    [
     7,
     24,
     2
    ],
    [
     24,
     25,
     1
    ],
    [
     24,
     26,
     2
    ],
    [
     26,
     4,
     2
    ],
    [
     23,
     11,
     2
    ],
    [
     22,
     17,
     2
    ]
   ]
  },
  "NUQZXROIVGBRGR-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": -6.458,
     "y": -0.002,
     "z": -0.458
    },
    {
     "el": "C",
     "x": -4.966,
     "y": 0.292,
     "z": -0.599
    },
    {
     "el": "O",
     "x": -4.281,
     "y": -0.878,
     "z": -0.157
    },
    {
     "el": "C",
     "x": -2.977,
     "y": -1.054,
     "z": -0.525
    },
    {
     "el": "C",
     "x": -2.418,
     "y": -2.265,
     "z": -0.099
    },
    {
     "el": "C",
     "x": -1.093,
     "y": -2.586,
     "z": -0.401
    },
    {
     "el": "C",
     "x": -0.315,
     "y": -1.682,
     "z": -1.117
    },
    {
     "el": "O",
     "x": 0.967,
     "y": -2.049,
     "z": -1.444
    },
    {
     "el": "C",
     "x": 1.996,
     "y": -1.289,
     "z": -0.904
    },
    {
     "el": "C",
     "x": 3.272,
     "y": -1.53,
     "z": -1.38
    },
    {
     "el": "N",
     "x": 4.359,
     "y": -0.867,
     "z": -0.92
    },
    {
     "el": "C",
     "x": 4.133,
     "y": 0.045,
     "z": 0.045
    },
    {
     "el": "C",
     "x": 5.198,
     "y": 0.765,
     "z": 0.57
    },
    {
     "el": "C",
     "x": 5.003,
     "y": 1.718,
     "z": 1.571
    },
    {
     "el": "C",
     "x": 3.72,
     "y": 1.949,
     "z": 2.051
    },
    {
     "el": "Cl",
     "x": 3.467,
     "y": 3.121,
     "z": 3.283
    },
    {
     "el": "C",
     "x": 2.639,
     "y": 1.236,
     "z": 1.538
    },
    {
     "el": "C",
     "x": 2.824,
     "y": 0.288,
     "z": 0.542
    },
    {
     "el": "N",
     "x": 1.757,
     "y": -0.38,
     "z": 0.067
    },
    {
     "el": "C",
     "x": -0.865,
     "y": -0.48,
     "z": -1.564
    },
    {
     "el": "C",
     "x": -2.193,
     "y": -0.162,
     "z": -1.259
    },
    {
     "el": "C",
     "x": -4.638,
     "y": 1.537,
     "z": 0.225
    },
    {
     "el": "O",
     "x": -4.007,
     "y": 1.604,
     "z": 1.267
    },
    {
     "el": "O",
     "x": -5.125,
     "y": 2.669,
     "z": -0.333
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     2,
     3,
     1
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     2
    ],
    [
     5,
     6,
     2
    ],
    [
     6,
     7,
     1
    ],
    [
     7,
     8,
     1
    ],
    [
     8,
     9,
     2
    ],
    [
     9,
     10,
     2
    ],
    [
     10,
     11,
     2
    ],
    [
     11,
     12,
     2
    ],
    [
     12,
     13,
     2
    ],
    [
     13,
     14,
     2
    ],
    [
     14,
     15,
     1
    ],
    [
     14,
     16,
     2
    ],
    [
     16,
     17,
     2
    ],
    [
     17,
     18,
     2
    ],
    [
     6,
     19,
     2
    ],
    [
     19,
     20,
     2
    ],
    [
     1,
     21,
     1
    ],
    [
     21,
     22,
     2
    ],
    [
     21,
     23,
     1
    ],
    [
     20,
     3,
     2
    ],
    [
     18,
     8,
     2
    ],
    [
     17,
     11,
     2
    ]
   ]
  },
  "QSAHHFJAWATNBG-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 1.729,
     "y": -3.646,
     "z": -1.843
    },
    {
     "el": "C",
     "x": 2.048,
     "y": -2.328,
     "z": -1.186
    },
    {
     "el": "C",
     "x": 3.333,
     "y": -1.793,
     "z": -1.353
    },
    {
     "el": "C",
     "x": 3.692,
     "y": -0.575,
     "z": -0.771
    },
    {
     "el": "C",
     "x": 2.768,
     "y": 0.139,
     "z": -0.004
    },
    {
     "el": "N",
     "x": 3.13,
     "y": 1.381,
     "z": 0.598
    },
    {
     "el": "C",
     "x": 4.358,
     "y": 2.01,
     "z": 0.549
    },
    {
     "el": "C",
     "x": 4.228,
     "y": 3.168,
     "z": 1.278
    },
    {
     "el": "N",
     "x": 2.966,
     "y": 3.286,
     "z": 1.778
    },
    {
     "el": "C",
     "x": 2.332,
     "y": 2.213,
     "z": 1.357
    },
    {
     "el": "C",
     "x": 1.479,
     "y": -0.39,
     "z": 0.164
    },
    {
     "el": "C",
     "x": 1.091,
     "y": -1.611,
     "z": -0.431
    },
    {
     "el": "C",
     "x": -0.317,
     "y": -2.169,
     "z": -0.208
    },
    {
     "el": "O",
     "x": -0.297,
     "y": -3.062,
     "z": 0.906
    },
    {
     "el": "C",
     "x": -1.443,
     "y": -1.123,
     "z": -0.12
    },
    {
     "el": "C",
     "x": -1.977,
     "y": -0.663,
     "z": 1.116
    },
    {
     "el": "C",
     "x": -1.516,
     "y": -1.167,
     "z": 2.461
    },
    {
     "el": "C",
     "x": -3.012,
     "y": 0.295,
     "z": 1.12
    },
    {
     "el": "C",
     "x": -3.512,
     "y": 0.824,
     "z": -0.069
    },
    {
     "el": "C",
     "x": -4.597,
     "y": 1.835,
     "z": -0.091
    },
    {
     "el": "O",
     "x": -5.089,
     "y": 2.332,
     "z": -1.088
    },
    {
     "el": "O",
     "x": -5.016,
     "y": 2.183,
     "z": 1.139
    },
    {
     "el": "C",
     "x": -2.98,
     "y": 0.396,
     "z": -1.285
    },
    {
     "el": "C",
     "x": -1.954,
     "y": -0.564,
     "z": -1.328
    },
    {
     "el": "C",
     "x": -1.441,
     "y": -0.972,
     "z": -2.688
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     2
    ],
    [
     2,
     3,
     2
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     2
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     2
    ],
    [
     4,
     10,
     2
    ],
    [
     10,
     11,
     2
    ],
    [
     11,
     12,
     1
    ],
    [
     12,
     13,
     1
    ],
    [
     12,
     14,
     1
    ],
    [
     14,
     15,
     2
    ],
    [
     15,
     16,
     1
    ],
    [
     15,
     17,
     2
    ],
    [
     17,
     18,
     2
    ],
    [
     18,
     19,
     1
    ],
    [
     19,
     20,
     2
    ],
    [
     19,
     21,
     1
    ],
    [
     18,
     22,
     2
    ],
    [
     22,
     23,
     2
    ],
    [
     23,
     24,
     1
    ],
    [
     11,
     1,
     2
    ],
    [
     23,
     14,
     2
    ],
    [
     9,
     5,
     2
    ]
   ]
  },
  "HBOMLICNUCNMMY-XLPZGREQSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": -4.811,
     "y": -0.977,
     "z": -0.383
    },
    {
     "el": "C",
     "x": -3.489,
     "y": -0.283,
     "z": -0.355
    },
    {
     "el": "C",
     "x": -2.334,
     "y": -0.865,
     "z": -0.008
    },
    {
     "el": "N",
     "x": -1.129,
     "y": -0.185,
     "z": 0.009
    },
    {
     "el": "C",
     "x": 0.087,
     "y": -0.904,
     "z": 0.386
    },
    {
     "el": "C",
     "x": 1.089,
     "y": -1.108,
     "z": -0.746
    },
    {
     "el": "C",
     "x": 2.304,
     "y": -0.304,
     "z": -0.326
    },
    {
     "el": "N",
     "x": 3.572,
     "y": -0.927,
     "z": -0.754
    },
    {
     "el": "N",
     "x": 3.883,
     "y": -2.037,
     "z": -0.287
    },
    {
     "el": "N",
     "x": 4.152,
     "y": -3.054,
     "z": 0.15
    },
    {
     "el": "C",
     "x": 2.147,
     "y": -0.167,
     "z": 1.188
    },
    {
     "el": "C",
     "x": 2.736,
     "y": 1.12,
     "z": 1.774
    },
    {
     "el": "O",
     "x": 2.293,
     "y": 2.293,
     "z": 1.099
    },
    {
     "el": "O",
     "x": 0.733,
     "y": -0.214,
     "z": 1.46
    },
    {
     "el": "C",
     "x": -1.052,
     "y": 1.155,
     "z": -0.344
    },
    {
     "el": "O",
     "x": -0.015,
     "y": 1.815,
     "z": -0.355
    },
    {
     "el": "N",
     "x": -2.234,
     "y": 1.745,
     "z": -0.702
    },
    {
     "el": "C",
     "x": -3.459,
     "y": 1.147,
     "z": -0.737
    },
    {
     "el": "O",
     "x": -4.473,
     "y": 1.751,
     "z": -1.068
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     2
    ],
    [
     2,
     3,
     2
    ],
    [
     3,
     4,
     1
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     1
    ],
    [
     6,
     7,
     1
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     2
    ],
    [
     6,
     10,
     1
    ],
    [
     10,
     11,
     1
    ],
    [
     11,
     12,
     1
    ],
    [
     10,
     13,
     1
    ],
    [
     3,
     14,
     2
    ],
    [
     14,
     15,
     2
    ],
    [
     14,
     16,
     2
    ],
    [
     16,
     17,
     2
    ],
    [
     17,
     18,
     2
    ],
    [
     17,
     1,
     2
    ],
    [
     13,
     4,
     1
    ]
   ]
  },
  "ULSDMUVEXKOYBU-ZDUSSCGKSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": -5.665,
     "y": 1.498,
     "z": 0.083
    },
    {
     "el": "N",
     "x": -4.491,
     "y": 1.596,
     "z": -0.78
    },
    {
     "el": "C",
     "x": -3.72,
     "y": 2.799,
     "z": -0.481
    },
    {
     "el": "C",
     "x": -3.669,
     "y": 0.373,
     "z": -0.761
    },
    {
     "el": "C",
     "x": -3.021,
     "y": -0.02,
     "z": 0.58
    },
    {
     "el": "C",
     "x": -2.195,
     "y": -1.266,
     "z": 0.464
    },
    {
     "el": "C",
     "x": -2.59,
     "y": -2.546,
     "z": 0.803
    },
    {
     "el": "N",
     "x": -1.549,
     "y": -3.399,
     "z": 0.549
    },
    {
     "el": "C",
     "x": -0.474,
     "y": -2.702,
     "z": 0.05
    },
    {
     "el": "C",
     "x": 0.79,
     "y": -3.154,
     "z": -0.343
    },
    {
     "el": "C",
     "x": 1.701,
     "y": -2.206,
     "z": -0.819
    },
    {
     "el": "C",
     "x": 1.364,
     "y": -0.85,
     "z": -0.906
    },
    {
     "el": "C",
     "x": 2.376,
     "y": 0.16,
     "z": -1.397
    },
    {
     "el": "C",
     "x": 3.294,
     "y": 0.65,
     "z": -0.279
    },
    {
     "el": "C",
     "x": 4.37,
     "y": 1.601,
     "z": -0.764
    },
    {
     "el": "O",
     "x": 4.63,
     "y": 2.441,
     "z": 0.37
    },
    {
     "el": "C",
     "x": 3.547,
     "y": 2.365,
     "z": 1.2
    },
    {
     "el": "O",
     "x": 3.416,
     "y": 2.993,
     "z": 2.235
    },
    {
     "el": "N",
     "x": 2.649,
     "y": 1.452,
     "z": 0.714
    },
    {
     "el": "C",
     "x": 0.086,
     "y": -0.424,
     "z": -0.503
    },
    {
     "el": "C",
     "x": -0.849,
     "y": -1.361,
     "z": -0.016
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     1
    ],
    [
     1,
     3,
     1
    ],
    [
     3,
     4,
     1
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     2
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     2
    ],
    [
     9,
     10,
     2
    ],
    [
     10,
     11,
     2
    ],
    [
     11,
     12,
     1
    ],
    [
     12,
     13,
     1
    ],
    [
     13,
     14,
     1
    ],
    [
     14,
     15,
     1
    ],
    [
     15,
     16,
     1
    ],
    [
     16,
     17,
     2
    ],
    [
     16,
     18,
     1
    ],
    [
     11,
     19,
     2
    ],
    [
     19,
     20,
     2
    ],
    [
     20,
     5,
     2
    ],
    [
     20,
     8,
     2
    ],
    [
     18,
     13,
     1
    ]
   ]
  },
  "ZAFYATHCZYHLPB-UHFFFAOYSA-N": {
   "atoms": [
    {
     "el": "C",
     "x": 5.625,
     "y": -1.668,
     "z": -1.71
    },
    {
     "el": "C",
     "x": 4.309,
     "y": -1.034,
     "z": -1.369
    },
    {
     "el": "C",
     "x": 3.877,
     "y": 0.111,
     "z": -2.049
    },
    {
     "el": "C",
     "x": 2.67,
     "y": 0.726,
     "z": -1.705
    },
    {
     "el": "C",
     "x": 1.877,
     "y": 0.205,
     "z": -0.678
    },
    {
     "el": "C",
     "x": 0.626,
     "y": 0.854,
     "z": -0.339
    },
    {
     "el": "N",
     "x": 0.531,
     "y": 2.211,
     "z": -0.153
    },
    {
     "el": "C",
     "x": -0.726,
     "y": 2.43,
     "z": 0.162
    },
    {
     "el": "C",
     "x": -1.407,
     "y": 3.635,
     "z": 0.49
    },
    {
     "el": "C",
     "x": -2.72,
     "y": 3.606,
     "z": 0.788
    },
    {
     "el": "C",
     "x": -3.479,
     "y": 2.357,
     "z": 0.787
    },
    {
     "el": "C",
     "x": -4.929,
     "y": 2.418,
     "z": 1.149
    },
    {
     "el": "C",
     "x": -2.833,
     "y": 1.218,
     "z": 0.47
    },
    {
     "el": "N",
     "x": -1.472,
     "y": 1.254,
     "z": 0.157
    },
    {
     "el": "C",
     "x": -0.611,
     "y": 0.239,
     "z": -0.221
    },
    {
     "el": "C",
     "x": -1.041,
     "y": -1.174,
     "z": -0.452
    },
    {
     "el": "C",
     "x": -1.174,
     "y": -1.962,
     "z": 0.851
    },
    {
     "el": "O",
     "x": -1.173,
     "y": -1.406,
     "z": 1.951
    },
    {
     "el": "N",
     "x": -1.329,
     "y": -3.345,
     "z": 0.733
    },
    {
     "el": "C",
     "x": -1.179,
     "y": -4.075,
     "z": -0.517
    },
    {
     "el": "C",
     "x": -1.296,
     "y": -4.146,
     "z": 1.948
    },
    {
     "el": "C",
     "x": 2.324,
     "y": -0.92,
     "z": 0.025
    },
    {
     "el": "C",
     "x": 3.532,
     "y": -1.534,
     "z": -0.318
    }
   ],
   "bonds": [
    [
     0,
     1,
     1
    ],
    [
     1,
     2,
     2
    ],
    [
     2,
     3,
     2
    ],
    [
     3,
     4,
     2
    ],
    [
     4,
     5,
     1
    ],
    [
     5,
     6,
     2
    ],
    [
     6,
     7,
     2
    ],
    [
     7,
     8,
     2
    ],
    [
     8,
     9,
     2
    ],
    [
     9,
     10,
     2
    ],
    [
     10,
     11,
     1
    ],
    [
     10,
     12,
     2
    ],
    [
     12,
     13,
     2
    ],
    [
     13,
     14,
     2
    ],
    [
     14,
     15,
     1
    ],
    [
     15,
     16,
     1
    ],
    [
     16,
     17,
     2
    ],
    [
     16,
     18,
     1
    ],
    [
     18,
     19,
     1
    ],
    [
     18,
     20,
     1
    ],
    [
     4,
     21,
     2
    ],
    [
     21,
     22,
     2
    ],
    [
     22,
     1,
     2
    ],
    [
     14,
     5,
     2
    ],
    [
     13,
     7,
     2
    ]
   ]
  }
 },
 "agent": [
  {
   "target": "cl",
   "rule": "constant width",
   "budget": 0.0,
   "threshold": 1.7477739482,
   "n": 183,
   "n_accepted": 0,
   "accept_fraction": 0.0,
   "mean_error_accepted": null,
   "mean_error_declined": 0.3941364606,
   "coverage_accepted": null,
   "coverage_declined": 0.9016393443,
   "spearman_test": 0.307267394,
   "spearman_calib": 0.1224142928
  },
  {
   "target": "cl",
   "rule": "per-compound",
   "budget": 0.25,
   "threshold": 1.563406813,
   "n": 183,
   "n_accepted": 62,
   "accept_fraction": 0.3387978142,
   "mean_error_accepted": 0.2693830678,
   "mean_error_declined": 0.4580596867,
   "coverage_accepted": 0.9193548387,
   "coverage_declined": 0.9173553719,
   "spearman_test": 0.307267394,
   "spearman_calib": 0.1224142928
  },
  {
   "target": "cl",
   "rule": "per-compound",
   "budget": 0.5,
   "threshold": 1.8480849152,
   "n": 183,
   "n_accepted": 117,
   "accept_fraction": 0.6393442623,
   "mean_error_accepted": 0.3499215802,
   "mean_error_declined": 0.472517385,
   "coverage_accepted": 0.905982906,
   "coverage_declined": 0.9393939394,
   "spearman_test": 0.307267394,
   "spearman_calib": 0.1224142928
  },
  {
   "target": "cl",
   "rule": "per-compound",
   "budget": 0.75,
   "threshold": 2.1692084335,
   "n": 183,
   "n_accepted": 157,
   "accept_fraction": 0.8579234973,
   "mean_error_accepted": 0.3762696756,
   "mean_error_declined": 0.5020243549,
   "coverage_accepted": 0.9171974522,
   "coverage_declined": 0.9230769231,
   "spearman_test": 0.307267394,
   "spearman_calib": 0.1224142928
  }
 ],
 "ood_by_similarity": [
  {
   "reference": "calib",
   "method": "fixed",
   "stratum": 1,
   "n": 45,
   "covered": 42,
   "coverage": 0.9333333333,
   "ci_lo": 0.8214312561,
   "ci_hi": 0.9770683835,
   "mean_similarity": 0.1843528152,
   "mean_abs_error": 0.3592657998,
   "mean_halfwidth": 0.9413210374
  },
  {
   "reference": "calib",
   "method": "fixed",
   "stratum": 2,
   "n": 45,
   "covered": 40,
   "coverage": 0.8888888889,
   "ci_lo": 0.7650062451,
   "ci_hi": 0.9515959956,
   "mean_similarity": 0.225955978,
   "mean_abs_error": 0.462674066,
   "mean_halfwidth": 0.9413210374
  },
  {
   "reference": "calib",
   "method": "fixed",
   "stratum": 3,
   "n": 47,
   "covered": 42,
   "coverage": 0.8936170213,
   "ci_lo": 0.7740546031,
   "ci_hi": 0.9536959004,
   "mean_similarity": 0.2770392895,
   "mean_abs_error": 0.4293366556,
   "mean_halfwidth": 0.9413210374
  },
  {
   "reference": "calib",
   "method": "fixed",
   "stratum": 4,
   "n": 46,
   "covered": 44,
   "coverage": 0.9565217391,
   "ci_lo": 0.8546747708,
   "ci_hi": 0.9879948064,
   "mean_similarity": 0.442787379,
   "mean_abs_error": 0.3252359897,
   "mean_halfwidth": 0.9413210374
  },
  {
   "reference": "calib",
   "method": "normalised",
   "stratum": 1,
   "n": 45,
   "covered": 42,
   "coverage": 0.9333333333,
   "ci_lo": 0.8214312561,
   "ci_hi": 0.9770683835,
   "mean_similarity": 0.1843528152,
   "mean_abs_error": 0.3592657998,
   "mean_halfwidth": 0.8861355483
  },
  {
   "reference": "calib",
   "method": "normalised",
   "stratum": 2,
   "n": 45,
   "covered": 40,
   "coverage": 0.8888888889,
   "ci_lo": 0.7650062451,
   "ci_hi": 0.9515959956,
   "mean_similarity": 0.225955978,
   "mean_abs_error": 0.462674066,
   "mean_halfwidth": 0.9232035381
  },
  {
   "reference": "calib",
   "method": "normalised",
   "stratum": 3,
   "n": 47,
   "covered": 42,
   "coverage": 0.8936170213,
   "ci_lo": 0.7740546031,
   "ci_hi": 0.9536959004,
   "mean_similarity": 0.2770392895,
   "mean_abs_error": 0.4293366556,
   "mean_halfwidth": 0.8380382483
  },
  {
   "reference": "calib",
   "method": "normalised",
   "stratum": 4,
   "n": 46,
   "covered": 44,
   "coverage": 0.9565217391,
   "ci_lo": 0.8546747708,
   "ci_hi": 0.9879948064,
   "mean_similarity": 0.442787379,
   "mean_abs_error": 0.3252359897,
   "mean_halfwidth": 0.8502882545
  },
  {
   "reference": "train",
   "method": "fixed",
   "stratum": 1,
   "n": 46,
   "covered": 43,
   "coverage": 0.9347826087,
   "ci_lo": 0.824969909,
   "ci_hi": 0.9775725455,
   "mean_similarity": 0.2301576436,
   "mean_abs_error": 0.3620273771,
   "mean_halfwidth": 0.9413210374
  },
  {
   "reference": "train",
   "method": "fixed",
   "stratum": 2,
   "n": 45,
   "covered": 41,
   "coverage": 0.9111111111,
   "ci_lo": 0.7926614883,
   "ci_hi": 0.9648894519,
   "mean_similarity": 0.3188186884,
   "mean_abs_error": 0.4188059288,
   "mean_halfwidth": 0.9413210374
  },
  {
   "reference": "train",
   "method": "fixed",
   "stratum": 3,
   "n": 46,
   "covered": 43,
   "coverage": 0.9347826087,
   "ci_lo": 0.824969909,
   "ci_hi": 0.9775725455,
   "mean_similarity": 0.4422825575,
   "mean_abs_error": 0.3757075526,
   "mean_halfwidth": 0.9413210374
  },
  {
   "reference": "train",
   "method": "fixed",
   "stratum": 4,
   "n": 46,
   "covered": 41,
   "coverage": 0.8913043478,
   "ci_lo": 0.7696189699,
   "ci_hi": 0.9526692392,
   "mean_similarity": 0.6528559327,
   "mean_abs_error": 0.4205412768,
   "mean_halfwidth": 0.9413210374
  },
  {
   "reference": "train",
   "method": "normalised",
   "stratum": 1,
   "n": 46,
   "covered": 42,
   "coverage": 0.9130434783,
   "ci_lo": 0.7967506436,
   "ci_hi": 0.9656646881,
   "mean_similarity": 0.2301576436,
   "mean_abs_error": 0.3620273771,
   "mean_halfwidth": 0.9105927725
  },
  {
   "reference": "train",
   "method": "normalised",
   "stratum": 2,
   "n": 45,
   "covered": 41,
   "coverage": 0.9111111111,
   "ci_lo": 0.7926614883,
   "ci_hi": 0.9648894519,
   "mean_similarity": 0.3188186884,
   "mean_abs_error": 0.4188059288,
   "mean_halfwidth": 0.9217717909
  },
  {
   "reference": "train",
   "method": "normalised",
   "stratum": 3,
   "n": 46,
   "covered": 44,
   "coverage": 0.9565217391,
   "ci_lo": 0.8546747708,
   "ci_hi": 0.9879948064,
   "mean_similarity": 0.4422825575,
   "mean_abs_error": 0.3757075526,
   "mean_halfwidth": 0.8769813352
  },
  {
   "reference": "train",
   "method": "normalised",
   "stratum": 4,
   "n": 46,
   "covered": 41,
   "coverage": 0.8913043478,
   "ci_lo": 0.7696189699,
   "ci_hi": 0.9526692392,
   "mean_similarity": 0.6528559327,
   "mean_abs_error": 0.4205412768,
   "mean_halfwidth": 0.7872429722
  }
 ],
 "curves": [
  {
   "inchikey": "DDLIGBOFAVUZHB-UHFFFAOYSA-N",
   "smiles": "Cc1ncc2n1-c1ccc(Cl)cc1C(c1ccccc1F)=NC2",
   "name": "Midazolam",
   "dose_mg_kg": 0.1,
   "infusion_min": 15.0,
   "bolus": false,
   "times": [
    0.08,
    0.17,
    0.25,
    0.33,
    0.42,
    0.5,
    0.67,
    0.75,
    1.0,
    1.5,
    2.0,
    2.5,
    3.0,
    4.0,
    5.0
   ],
   "conc": [
    22.2,
    136.8,
    120.5,
    81.4,
    78.2,
    68.4,
    63.5,
    60.3,
    55.4,
    35.2,
    28.7,
    18.9,
    15.0,
    10.8,
    6.5
   ],
   "grid": [
    0.048,
    0.0501,
    0.0523,
    0.0547,
    0.0571,
    0.0596,
    0.0623,
    0.065,
    0.0679,
    0.0709,
    0.074,
    0.0773,
    0.0807,
    0.0843,
    0.088,
    0.0919,
    0.096,
    0.1003,
    0.1047,
    0.1093,
    0.1142,
    0.1192,
    0.1245,
    0.13,
    0.1358,
    0.1418,
    0.1481,
    0.1546,
    0.1615,
    0.1686,
    0.1761,
    0.1839,
    0.1921,
    0.2006,
    0.2094,
    0.2187,
    0.2284,
    0.2385,
    0.2491,
    0.2601,
    0.2716,
    0.2836,
    0.2962,
    0.3093,
    0.323,
    0.3373,
    0.3523,
    0.3679,
    0.3842,
    0.4012,
    0.4189,
    0.4375,
    0.4568,
    0.4771,
    0.4982,
    0.5203,
    0.5433,
    0.5674,
    0.5925,
    0.6187,
    0.6461,
    0.6747,
    0.7046,
    0.7358,
    0.7684,
    0.8024,
    0.838,
    0.8751,
    0.9138,
    0.9543,
    0.9965,
    1.0407,
    1.0868,
    1.1349,
    1.1851,
    1.2376,
    1.2924,
    1.3496,
    1.4094,
    1.4718,
    1.537,
    1.6051,
    1.6761,
    1.7504,
    1.8279,
    1.9088,
    1.9933,
    2.0816,
    2.1738,
    2.2701,
    2.3706,
    2.4755,
    2.5852,
    2.6996,
    2.8192,
    2.944,
    3.0744,
    3.2105,
    3.3527,
    3.5012,
    3.6562,
    3.8181,
    3.9872,
    4.1638,
    4.3481,
    4.5407,
    4.7418,
    4.9517,
    5.171,
    5.4
   ],
   "predicted": [
    12.5788,
    13.134,
    13.7135,
    14.3185,
    14.9501,
    15.6095,
    16.2978,
    17.0163,
    17.7663,
    18.5493,
    19.3666,
    20.2197,
    21.1102,
    22.0396,
    23.0098,
    24.0224,
    25.0792,
    26.1823,
    27.3335,
    28.5349,
    29.7887,
    31.0972,
    32.4626,
    33.8875,
    35.3744,
    36.9258,
    38.5446,
    40.2336,
    41.9958,
    43.8342,
    45.7522,
    47.7531,
    49.8403,
    52.0174,
    54.2883,
    56.6568,
    59.127,
    61.7032,
    64.3896,
    64.5374,
    64.4366,
    64.3316,
    64.222,
    64.1078,
    63.9888,
    63.8647,
    63.7354,
    63.6006,
    63.4602,
    63.3138,
    63.1614,
    63.0026,
    62.8372,
    62.665,
    62.4856,
    62.2988,
    62.1043,
    61.9019,
    61.6912,
    61.472,
    61.2439,
    61.0066,
    60.7597,
    60.503,
    60.2361,
    59.9586,
    59.6702,
    59.3705,
    59.0591,
    58.7357,
    58.3999,
    58.0512,
    57.6894,
    57.3139,
    56.9244,
    56.5204,
    56.1017,
    55.6677,
    55.218,
    54.7524,
    54.2703,
    53.7714,
    53.2552,
    52.7216,
    52.17,
    51.6001,
    51.0116,
    50.4043,
    49.7777,
    49.1318,
    48.4661,
    47.7806,
    47.0752,
    46.3495,
    45.6037,
    44.8377,
    44.0515,
    43.2452,
    42.4189,
    41.5729,
    40.7074,
    39.8228,
    38.9196,
    37.9982,
    37.0593,
    36.1036,
    35.1318,
    34.1449,
    33.1439,
    32.1299
   ],
   "lombardo": [
    17.334,
    18.096,
    18.8913,
    19.7213,
    20.5874,
    21.4912,
    22.4344,
    23.4185,
    24.4454,
    25.5168,
    26.6347,
    27.8011,
    29.0179,
    30.2872,
    31.6114,
    32.9927,
    34.4336,
    35.9364,
    37.5038,
    39.1384,
    40.8431,
    42.6207,
    44.4743,
    46.407,
    48.4219,
    50.5225,
    52.7122,
    54.9947,
    57.3736,
    59.8528,
    62.4364,
    65.1284,
    67.9331,
    70.855,
    73.8987,
    77.0687,
    80.3701,
    83.8079,
    87.3872,
    87.446,
    87.1553,
    86.8528,
    86.538,
    86.2105,
    85.8698,
    85.5154,
    85.1469,
    84.7638,
    84.3656,
    83.9517,
    83.5217,
    83.075,
    82.611,
    82.1293,
    81.6292,
    81.1103,
    80.5718,
    80.0134,
    79.4343,
    78.8341,
    78.2122,
    77.5679,
    76.9008,
    76.2103,
    75.4958,
    74.7568,
    73.9928,
    73.2033,
    72.3878,
    71.5459,
    70.6772,
    69.7813,
    68.8578,
    67.9065,
    66.927,
    65.9193,
    64.8832,
    63.8185,
    62.7253,
    61.6037,
    60.4539,
    59.276,
    58.0705,
    56.8377,
    55.5783,
    54.2929,
    52.9823,
    51.6474,
    50.2892,
    48.9091,
    47.5082,
    46.0881,
    44.6505,
    43.197,
    41.7296,
    40.2504,
    38.7617,
    37.2657,
    35.7652,
    34.2626,
    32.7608,
    31.2628,
    29.7714,
    28.29,
    26.8215,
    25.3693,
    23.9367,
    22.5269,
    21.1432,
    19.7889
   ],
   "auc_basis": "0-5h",
   "auc_truth_source": "trapezoid on the digitised curve",
   "auc_pred": 238.6,
   "auc_obs": 149.7,
   "auc_lombardo": 240.4,
   "auc_lo": 27.3,
   "auc_hi": 2084.6,
   "fold_model": 1.59,
   "fold_lombardo": 1.61,
   "cmax_pred": null,
   "cmax_obs": null,
   "source": "Mandema et al., as re-plotted in Vossen 2007 Fig 2a, Theor Biol Med Model 4:13, doi:10.1186/1742-4682-4-13, PMC1853074; digitised BY EYE from the semi-log panel, accuracy +/-10-15%; original umol/L converted at MW 325.77 g/mol. PILOT - not curated data."
  },
  {
   "inchikey": "AOJJSUZBOXZQNB-TZSSRYMLSA-N",
   "smiles": "COc1cccc2c1C(=O)c1c(O)c3c(c(O)c1C2=O)C[C@@](O)(C(=O)CO)C[C@@H]3O[C@H]1C[C@H](N)[C@H](O)[C@H](C)O1",
   "name": "Doxorubicin",
   "dose_mg_kg": 1.746,
   "infusion_min": 15.0,
   "bolus": false,
   "times": [
    0.25,
    0.75,
    1.2,
    1.8,
    3.0,
    7.5,
    24.0,
    48.0,
    72.0
   ],
   "conc": [
    2700.0,
    155.0,
    85.0,
    58.0,
    47.0,
    34.0,
    19.0,
    11.5,
    8.5
   ],
   "grid": [
    0.15,
    0.1589,
    0.1682,
    0.1782,
    0.1887,
    0.1998,
    0.2116,
    0.2241,
    0.2373,
    0.2513,
    0.2662,
    0.2819,
    0.2985,
    0.3161,
    0.3348,
    0.3545,
    0.3755,
    0.3976,
    0.4211,
    0.446,
    0.4723,
    0.5001,
    0.5297,
    0.5609,
    0.594,
    0.6291,
    0.6662,
    0.7056,
    0.7472,
    0.7913,
    0.838,
    0.8875,
    0.9398,
    0.9953,
    1.0541,
    1.1163,
    1.1822,
    1.2519,
    1.3258,
    1.4041,
    1.487,
    1.5747,
    1.6677,
    1.7661,
    1.8703,
    1.9807,
    2.0976,
    2.2214,
    2.3526,
    2.4914,
    2.6385,
    2.7942,
    2.9591,
    3.1338,
    3.3187,
    3.5146,
    3.722,
    3.9417,
    4.1744,
    4.4208,
    4.6817,
    4.958,
    5.2506,
    5.5606,
    5.8887,
    6.2363,
    6.6044,
    6.9942,
    7.407,
    7.8442,
    8.3072,
    8.7975,
    9.3168,
    9.8666,
    10.449,
    11.0657,
    11.7189,
    12.4105,
    13.143,
    13.9188,
    14.7403,
    15.6103,
    16.5317,
    17.5074,
    18.5407,
    19.635,
    20.794,
    22.0213,
    23.321,
    24.6975,
    26.1552,
    27.6989,
    29.3338,
    31.0651,
    32.8987,
    34.8404,
    36.8968,
    39.0746,
    41.3808,
    43.8232,
    46.4098,
    49.149,
    52.0499,
    55.122,
    58.3755,
    61.8209,
    65.4698,
    69.3339,
    73.4262,
    77.76
   ],
   "predicted": [
    89.6421,
    94.9081,
    100.4819,
    106.3814,
    112.6252,
    119.2334,
    126.2268,
    133.6277,
    141.4594,
    148.9505,
    148.8197,
    148.6812,
    148.5347,
    148.3797,
    148.2157,
    148.0422,
    147.8587,
    147.6647,
    147.4594,
    147.2424,
    147.0129,
    146.7702,
    146.5137,
    146.2425,
    145.9559,
    145.6529,
    145.3327,
    144.9945,
    144.6371,
    144.2595,
    143.8608,
    143.4397,
    142.9952,
    142.5258,
    142.0305,
    141.5078,
    140.9564,
    140.3747,
    139.7613,
    139.1147,
    138.4331,
    137.715,
    136.9585,
    136.162,
    135.3234,
    134.441,
    133.5128,
    132.5368,
    131.5109,
    130.4332,
    129.3014,
    128.1136,
    126.8676,
    125.5612,
    124.1924,
    122.7591,
    121.2592,
    119.6907,
    118.0518,
    116.3406,
    114.5555,
    112.6948,
    110.7573,
    108.7417,
    106.6471,
    104.4729,
    102.2186,
    99.8844,
    97.4704,
    94.9775,
    92.407,
    89.7605,
    87.0404,
    84.2497,
    81.3916,
    78.4706,
    75.4913,
    72.4595,
    69.3813,
    66.2639,
    63.1151,
    59.9434,
    56.7581,
    53.5692,
    50.3871,
    47.2231,
    44.0887,
    40.9958,
    37.9566,
    34.9833,
    32.088,
    29.2827,
    26.5787,
    23.9868,
    21.517,
    19.1781,
    16.9778,
    14.9221,
    13.0159,
    11.2619,
    9.6614,
    8.2137,
    6.9164,
    5.7651,
    4.7542,
    3.8761,
    3.1224,
    2.4833,
    1.9485,
    1.5072
   ],
   "lombardo": [
    47.4724,
    50.2652,
    53.2218,
    56.3517,
    59.6649,
    63.172,
    66.8845,
    70.8141,
    74.9735,
    78.9549,
    78.907,
    78.8563,
    78.8027,
    78.7459,
    78.6858,
    78.6222,
    78.5549,
    78.4837,
    78.4084,
    78.3288,
    78.2445,
    78.1553,
    78.061,
    77.9612,
    77.8557,
    77.7441,
    77.6261,
    77.5013,
    77.3694,
    77.2299,
    77.0825,
    76.9267,
    76.762,
    76.588,
    76.4042,
    76.21,
    76.0048,
    75.7882,
    75.5594,
    75.3179,
    75.063,
    74.794,
    74.5102,
    74.2107,
    73.895,
    73.562,
    73.211,
    72.8412,
    72.4515,
    72.0411,
    71.609,
    71.1543,
    70.6758,
    70.1727,
    69.6437,
    69.0879,
    68.504,
    67.8912,
    67.2481,
    66.5737,
    65.8668,
    65.1264,
    64.3514,
    63.5407,
    62.6933,
    61.8082,
    60.8845,
    59.9213,
    58.9178,
    57.8735,
    56.7876,
    55.6599,
    54.4901,
    53.278,
    52.0237,
    50.7276,
    49.3901,
    48.0122,
    46.5948,
    45.1393,
    43.6475,
    42.1214,
    40.5633,
    38.976,
    37.3627,
    35.727,
    34.0727,
    32.4042,
    30.7262,
    29.0439,
    27.3625,
    25.6879,
    24.0261,
    22.3832,
    20.7657,
    19.18,
    17.6325,
    16.1296,
    14.6774,
    13.2817,
    11.9481,
    10.6815,
    9.4863,
    8.3659,
    7.3234,
    6.3606,
    5.4786,
    4.6775,
    3.9565,
    3.3137
   ],
   "auc_basis": "0-inf",
   "auc_truth_source": "reported in the paper",
   "auc_pred": 2532.3,
   "auc_obs": 2580.0,
   "auc_lombardo": 1940.0,
   "auc_lo": 289.9,
   "auc_hi": 22122.2,
   "fold_model": 0.98,
   "fold_lombardo": 0.75,
   "cmax_pred": null,
   "cmax_obs": null,
   "source": "Villalobos 2020 Cancer Med 9:882 Fig 1A Part A black series, doi:10.1002/cam4.2728, PMC6997100; 75 mg/m2 converted with PART A's own Table 1 means, BSA 1.9 m2 and weight 81.6 kg: 142.5 mg / 81.6 kg = 1.746 mg/kg. Was 1.796 until 29 Dec, from Table 1's OVERALL column which pools Parts A and B while this row is Part A alone (D-063). The third digit is noise: BSA is printed to two significant figures, so '1.9' admits 1.700-1.792 mg/kg, +/-2.6%, as large as the correction. Read it as 1.75 mg/kg; IV; 15-minute IV infusion, stated in the paper section 3.2 for Figure 1A and in Table 3 footnote d (corrects D-049); first sample 0.25 h; digitised by eye. PILOT."
  },
  {
   "inchikey": "DCOPUUMXTXDBNB-UHFFFAOYSA-N",
   "smiles": "O=C(O)Cc1ccccc1Nc1c(Cl)cccc1Cl",
   "name": "Diclofenac",
   "dose_mg_kg": 1.1108,
   "infusion_min": 0.0833,
   "bolus": true,
   "times": [
    0.05,
    0.1,
    0.17,
    0.33,
    0.5,
    0.67,
    0.83,
    1.0,
    1.25,
    1.5,
    2.0
   ],
   "conc": [
    17800.0,
    11900.0,
    7400.0,
    3600.0,
    2000.0,
    1450.0,
    900.0,
    650.0,
    450.0,
    300.0,
    150.0
   ],
   "grid": [
    0.03,
    0.0312,
    0.0324,
    0.0337,
    0.0351,
    0.0365,
    0.038,
    0.0395,
    0.0411,
    0.0427,
    0.0444,
    0.0462,
    0.048,
    0.05,
    0.052,
    0.054,
    0.0562,
    0.0585,
    0.0608,
    0.0632,
    0.0658,
    0.0684,
    0.0711,
    0.074,
    0.0769,
    0.08,
    0.0832,
    0.0865,
    0.09,
    0.0936,
    0.0973,
    0.1012,
    0.1053,
    0.1095,
    0.1139,
    0.1184,
    0.1232,
    0.1281,
    0.1332,
    0.1386,
    0.1441,
    0.1499,
    0.1559,
    0.1621,
    0.1686,
    0.1754,
    0.1824,
    0.1897,
    0.1973,
    0.2051,
    0.2134,
    0.2219,
    0.2308,
    0.24,
    0.2496,
    0.2596,
    0.27,
    0.2808,
    0.292,
    0.3037,
    0.3159,
    0.3285,
    0.3417,
    0.3553,
    0.3695,
    0.3843,
    0.3997,
    0.4157,
    0.4323,
    0.4496,
    0.4676,
    0.4863,
    0.5058,
    0.526,
    0.5471,
    0.569,
    0.5918,
    0.6154,
    0.6401,
    0.6657,
    0.6923,
    0.72,
    0.7488,
    0.7788,
    0.81,
    0.8424,
    0.8761,
    0.9111,
    0.9476,
    0.9855,
    1.0249,
    1.066,
    1.1086,
    1.153,
    1.1991,
    1.2471,
    1.297,
    1.3489,
    1.4029,
    1.459,
    1.5174,
    1.5781,
    1.6413,
    1.7069,
    1.7752,
    1.8463,
    1.9201,
    1.997,
    2.0769,
    2.16
   ],
   "predicted": [
    8010.3646,
    7996.6263,
    7982.3633,
    7967.5565,
    7952.1864,
    7936.2326,
    7919.6744,
    7902.4903,
    7884.6581,
    7866.155,
    7846.9576,
    7827.0417,
    7806.3825,
    7784.9544,
    7762.7313,
    7739.6862,
    7715.7915,
    7691.0189,
    7665.3394,
    7638.7233,
    7611.1401,
    7582.5589,
    7552.9478,
    7522.2745,
    7490.5059,
    7457.6085,
    7423.5478,
    7388.2893,
    7351.7975,
    7314.0366,
    7274.9705,
    7234.5624,
    7192.7755,
    7149.5725,
    7104.916,
    7058.7684,
    7011.0921,
    6961.8496,
    6911.0035,
    6858.5167,
    6804.3525,
    6748.4745,
    6690.8473,
    6631.4362,
    6570.2072,
    6507.1277,
    6442.1665,
    6375.2937,
    6306.4813,
    6235.7031,
    6162.9352,
    6088.1562,
    6011.3472,
    5932.4925,
    5851.5795,
    5768.5992,
    5683.5466,
    5596.4205,
    5507.2246,
    5415.9672,
    5322.662,
    5227.3279,
    5129.99,
    5030.6793,
    4929.4336,
    4826.2976,
    4721.323,
    4614.5692,
    4506.1034,
    4396.0011,
    4284.346,
    4171.2303,
    4056.7553,
    3941.0311,
    3824.1767,
    3706.3205,
    3587.5997,
    3468.1607,
    3348.1586,
    3227.7574,
    3107.129,
    2986.4536,
    2865.9186,
    2745.7183,
    2626.0531,
    2507.1288,
    2389.1554,
    2272.3464,
    2156.9175,
    2043.0856,
    1931.067,
    1821.0765,
    1713.3255,
    1608.0206,
    1505.3622,
    1405.5423,
    1308.7434,
    1215.1364,
    1124.8792,
    1038.115,
    954.9708,
    875.5561,
    799.9613,
    728.2573,
    660.4937,
    596.6989,
    536.8791,
    481.0187,
    429.0799,
    381.0032
   ],
   "lombardo": [
    4909.8065,
    4904.1836,
    4898.3425,
    4892.2751,
    4885.9729,
    4879.4271,
    4872.6286,
    4865.5682,
    4858.2361,
    4850.6223,
    4842.7165,
    4834.508,
    4825.9859,
    4817.1386,
    4807.9545,
    4798.4215,
    4788.5271,
    4778.2583,
    4767.6021,
    4756.5446,
    4745.0719,
    4733.1694,
    4720.8223,
    4708.0153,
    4694.7327,
    4680.9584,
    4666.6757,
    4651.8677,
    4636.5171,
    4620.6059,
    4604.1159,
    4587.0285,
    4569.3246,
    4550.9848,
    4531.9891,
    4512.3175,
    4491.9493,
    4470.8635,
    4449.039,
    4426.4542,
    4403.0873,
    4378.9162,
    4353.9186,
    4328.0721,
    4301.3541,
    4273.7419,
    4245.2128,
    4215.7441,
    4185.3132,
    4153.8976,
    4121.4751,
    4088.0235,
    4053.5214,
    4017.9475,
    3981.2813,
    3943.5028,
    3904.5928,
    3864.533,
    3823.3061,
    3780.8961,
    3737.2879,
    3692.4683,
    3646.4252,
    3599.1487,
    3550.6305,
    3500.8646,
    3449.847,
    3397.5766,
    3344.0544,
    3289.2848,
    3233.275,
    3176.0354,
    3117.58,
    3057.9266,
    2997.0967,
    2935.1159,
    2872.0144,
    2807.8265,
    2742.5915,
    2676.3534,
    2609.1613,
    2541.0694,
    2472.1371,
    2402.4295,
    2332.0169,
    2260.975,
    2189.3853,
    2117.3345,
    2044.9148,
    1972.2236,
    1899.3635,
    1826.4419,
    1753.5707,
    1680.8661,
    1608.4481,
    1536.4402,
    1464.9686,
    1394.1618,
    1324.1497,
    1255.0632,
    1187.0333,
    1120.1901,
    1054.662,
    990.575,
    928.0512,
    867.2084,
    808.1587,
    751.0075,
    695.8527,
    642.7835
   ],
   "auc_basis": "0-inf",
   "auc_truth_source": "reported in the paper",
   "auc_pred": 5841.8,
   "auc_obs": 5409.8,
   "auc_lombardo": 5289.5,
   "auc_lo": 668.7,
   "auc_hi": 51034.9,
   "fold_model": 1.08,
   "fold_lombardo": 0.98,
   "cmax_pred": 8353.2,
   "cmax_obs": 17800.0,
   "source": "Leuratti 2019 Eur J Drug Metab Pharmacokinet 44:681 Fig 1, doi:10.1007/s13318-019-00558-8, PMC6746683; 75 mg diclofenac sodium 5-s IV bolus, healthy volunteers N=8, converted with the paper's own mean weight 67.52 kg; digitised by eye. PILOT."
  }
 ],
 "error_predictors": {
  "tanimoto_to_train": -0.0023860273,
  "tanimoto_to_calib": -0.0763062885,
  "ensemble_spread": 0.307267394
 },
 "endpoint_accuracy": {
  "auc": {
   "label": "auc",
   "n": 183,
   "gmfe": 2.4782,
   "afe": 1.041115,
   "within_2fold": 0.502732,
   "within_3fold": 0.677596,
   "within_5fold": 0.84153,
   "restates": "cl"
  },
  "cmax": {
   "label": "cmax",
   "n": 183,
   "gmfe": 2.216486,
   "afe": 1.150971,
   "within_2fold": 0.568306,
   "within_3fold": 0.715847,
   "within_5fold": 0.885246,
   "restates": "vdss"
  }
 }
};

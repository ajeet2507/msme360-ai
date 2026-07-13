// financial-processor.ts
import { GstProcessor, RawGstInput, ProcessedGstData } from "./gst-processor";
import { UpiProcessor, RawUpiInput, ProcessedUpiData } from "./upi-processor";
import { EpfoProcessor, RawEpfoInput, ProcessedEpfoData } from "./epfo-processor";
import { AaProcessor, RawAaInput, ProcessedAaData } from "./aa-processor";
import { ScoreEngineInput } from "../score-engine";

export interface RawFinancialData {
  gst: RawGstInput;
  upi: RawUpiInput;
  epfo: RawEpfoInput;
  aa: RawAaInput;
}

export interface ProcessedFinancialData {
  gst: ProcessedGstData;
  upi: ProcessedUpiData;
  epfo: ProcessedEpfoData;
  aa: ProcessedAaData;
  scoreEngineInput: ScoreEngineInput;
}

export class FinancialProcessor {
  /**
   * Orchestrates the processing of all raw financial data streams,
   * validates and normalizes them, and returns a unified object
   * that is directly compatible with the Score Engine.
   */
  public static processAll(data: RawFinancialData): ProcessedFinancialData {
    // Process individual data streams
    const processedGst = GstProcessor.process(data.gst);
    const processedUpi = UpiProcessor.process(data.upi);
    const processedEpfo = EpfoProcessor.process(data.epfo);
    const processedAa = AaProcessor.process(data.aa);

    // Map to the existing ScoreEngineInput format
    const scoreEngineInput: ScoreEngineInput = {
      gst: {
        onTimeFilingRatio: processedGst.onTimeFilingRatio,
        itcUtilizationRatio: processedGst.itcUtilizationRatio
      },
      cashFlow: {
        operatingCashFlowMargin: processedAa.operatingCashFlowMargin,
        debtServiceCoverageRatio: processedAa.debtServiceCoverageRatio
      },
      revenue: {
        yoyGrowthRate: processedAa.yoyGrowthRate,
        netProfitMargin: processedAa.netProfitMargin
      },
      upi: {
        monthlyTransactionVolume: processedUpi.monthlyTransactionVolume,
        creditToDebitRatio: processedUpi.creditToDebitRatio
      },
      epfo: {
        onTimePaymentRatio: processedEpfo.onTimePaymentRatio,
        employeeRetentionRate: processedEpfo.employeeRetentionRate
      }
    };

    return {
      gst: processedGst,
      upi: processedUpi,
      epfo: processedEpfo,
      aa: processedAa,
      scoreEngineInput
    };
  }
}

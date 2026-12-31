import Speech
import AVFoundation
@main struct T{static func main() async throws{
 let loc=Locale(identifier:"en-US")
 let t0=SpeechTranscriber(locale:loc,transcriptionOptions:[],reportingOptions:[],attributeOptions:[.audioTimeRange])
 if let q=try await AssetInventory.assetInstallationRequest(supporting:[t0]){print("installing model");try await q.downloadAndInstall()}
 for p in CommandLine.arguments.dropFirst(){
  let t=SpeechTranscriber(locale:loc,transcriptionOptions:[],reportingOptions:[],attributeOptions:[.audioTimeRange])
  let an=SpeechAnalyzer(modules:[t]);let f=try AVAudioFile(forReading:URL(fileURLWithPath:p))
  let k=Task{var o="";for try await r in t.results{for run in r.text.runs{let s=String(r.text[run.range].characters);if let tr=run.audioTimeRange{o+=String(format:"%.2f\t%.2f\t",tr.start.seconds,tr.end.seconds)+s+"\n"}}};return o}
  if let last=try await an.analyzeSequence(from:f){try await an.finalizeAndFinish(through:last)}
  let o=try await k.value;try o.write(toFile:p.replacingOccurrences(of:".m4a",with:".tsv"),atomically:true,encoding:.utf8)
  print("==",(p as NSString).lastPathComponent);print(o.split(separator:"\n").map{$0.split(separator:"\t",omittingEmptySubsequences:false).last!}.joined())
 }}}

import AVFoundation
import CoreImage
// in out frame.png cues.png cues.json cropTop posterSecond poster.jpg bitrate gain
let a=CommandLine.arguments;let H=1920.0
let J=try! JSONSerialization.jsonObject(with:Data(contentsOf:URL(fileURLWithPath:a[5]))) as! [String:Any]
let A=J["a"] as! Double,B=J["b"] as! Double,C=(J["cues"] as! [[Any]]).map{(($0[0] as! NSNumber).doubleValue,($0[1] as! NSNumber).doubleValue)}
let s=AVURLAsset(url:URL(fileURLWithPath:a[1]));let out=URL(fileURLWithPath:a[2]);try? FileManager.default.removeItem(at:out)
var fr=CIImage(contentsOf:URL(fileURLWithPath:a[3]))!;fr=fr.transformed(by:CGAffineTransform(translationX:0,y:-(fr.extent.height-H))).cropped(to:CGRect(x:0,y:0,width:1080,height:H))
let cq=CIImage(contentsOf:URL(fileURLWithPath:a[4]))!;let ch=cq.extent.height
let caps=(0..<C.count).map{i in cq.cropped(to:CGRect(x:0,y:ch-Double(i+1)*140,width:1080,height:140)).transformed(by:CGAffineTransform(translationX:0,y:(H-1514-70)-(ch-Double(i+1)*140)))}
let ctx=CIContext();let k=1040.0/1080,ct=Double(a[6])!,gain=Float(a[10])!
func compose(_ i:CIImage,_ t:Double)->CIImage{ // window: 20..1060 across, 680..1440 down
 var v=i.transformed(by:CGAffineTransform(scaleX:k,y:k));let top=H*k-ct*k
 v=v.transformed(by:CGAffineTransform(translationX:20,y:(H-680)-top)).cropped(to:CGRect(x:18,y:H-1442,width:1044,height:764))
 var o=fr.composited(over:v)
 if let n=C.firstIndex(where:{t>=$0.0&&t<$0.1}){o=caps[n].composited(over:o)}
 return o.cropped(to:CGRect(x:0,y:0,width:1080,height:H))}
let r=try! AVAssetReader(asset:s);r.timeRange=CMTimeRange(start:CMTime(seconds:A,preferredTimescale:600),duration:CMTime(seconds:B-A,preferredTimescale:600))
let w=try! AVAssetWriter(outputURL:out,fileType:.mp4);w.shouldOptimizeForNetworkUse=true
let vo=AVAssetReaderTrackOutput(track:s.tracks(withMediaType:.video)[0],outputSettings:[kCVPixelBufferPixelFormatTypeKey as String:kCVPixelFormatType_32BGRA])
let ao=AVAssetReaderTrackOutput(track:s.tracks(withMediaType:.audio)[0],outputSettings:[AVFormatIDKey:kAudioFormatLinearPCM,AVLinearPCMBitDepthKey:32,AVLinearPCMIsFloatKey:true,AVLinearPCMIsNonInterleaved:false,AVLinearPCMIsBigEndianKey:false]);r.add(vo);r.add(ao)
let vi=AVAssetWriterInput(mediaType:.video,outputSettings:[AVVideoCodecKey:AVVideoCodecType.h264,AVVideoWidthKey:1080,AVVideoHeightKey:1920,AVVideoCompressionPropertiesKey:[AVVideoAverageBitRateKey:Int(a[9])!,AVVideoProfileLevelKey:AVVideoProfileLevelH264HighAutoLevel,AVVideoMaxKeyFrameIntervalKey:90]])
let ad=AVAssetWriterInputPixelBufferAdaptor(assetWriterInput:vi,sourcePixelBufferAttributes:[kCVPixelBufferPixelFormatTypeKey as String:kCVPixelFormatType_32BGRA,kCVPixelBufferWidthKey as String:1080,kCVPixelBufferHeightKey as String:1920])
let ai=AVAssetWriterInput(mediaType:.audio,outputSettings:[AVFormatIDKey:kAudioFormatMPEG4AAC,AVSampleRateKey:44100,AVNumberOfChannelsKey:2,AVEncoderBitRateKey:112000])
w.add(vi);w.add(ai);r.startReading();w.startWriting();w.startSession(atSourceTime:CMTime(seconds:A,preferredTimescale:600))
let cs=CGColorSpace(name:CGColorSpace.itur_709)!;let g=DispatchGroup();var shot=false,vd=false,adn=false;let pt=Double(a[7])!
g.enter();vi.requestMediaDataWhenReady(on:DispatchQueue(label:"v")){while !vd&&vi.isReadyForMoreMediaData{autoreleasepool{
 guard let b=vo.copyNextSampleBuffer() else{vi.markAsFinished();vd=true;g.leave();return}
 guard let ib=CMSampleBufferGetImageBuffer(b) else{return}
 let T=CMSampleBufferGetPresentationTimeStamp(b),t=T.seconds-A;let im=compose(CIImage(cvPixelBuffer:ib),t);var o:CVPixelBuffer?;CVPixelBufferPoolCreatePixelBuffer(nil,ad.pixelBufferPool!,&o)
 ctx.render(im,to:o!,bounds:im.extent,colorSpace:cs);ad.append(o!,withPresentationTime:T)
 if !shot&&t>=pt{shot=true;try! ctx.writeJPEGRepresentation(of:im,to:URL(fileURLWithPath:a[8]),colorSpace:CGColorSpace(name:CGColorSpace.sRGB)!)}}}}
func lift(_ x:Float)->Float{let y=x*gain,m=abs(y);if m<=0.6{return y};let z=0.6+0.37*tanhf((m-0.6)/0.37);return y<0 ? -z:z} // louder, with soft peaks
g.enter();ai.requestMediaDataWhenReady(on:DispatchQueue(label:"a")){while !adn&&ai.isReadyForMoreMediaData{if let b=ao.copyNextSampleBuffer(){
  let d=CMSampleBufferGetDataBuffer(b)!;let n=CMBlockBufferGetDataLength(d);var x=[Float](repeating:0,count:n/4);CMBlockBufferCopyDataBytes(d,atOffset:0,dataLength:n,destination:&x);for i in 0..<x.count{x[i]=lift(x[i])};CMBlockBufferReplaceDataBytes(with:x,blockBuffer:d,offsetIntoDestination:0,dataLength:n);ai.append(b)
 }else{ai.markAsFinished();adn=true;g.leave()}}}
g.wait();let m=DispatchSemaphore(value:0);w.finishWriting{m.signal()};m.wait();print(out.lastPathComponent,w.status == .completed ? "ok":"FAIL \(String(describing:w.error)) \(String(describing:r.error))")

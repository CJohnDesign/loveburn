import AVFoundation
import AppKit
import CoreImage
// Swaps the art above and below a vertical 1080x1920 guide video for the SHOWTIME!
// 2027 frame. macOS only. Build: swiftc -O reframe.swift -o reframe
// Run: ./reframe in.mp4 out.mp4 frame-showtime-2027.png 1038 <poster second> poster.jpg 1600000 0 0
// 1038 is the height kept from the original, from row 478 (SRC0=... changes the row).
let a=CommandLine.arguments;let SRC0=Double(ProcessInfo.processInfo.environment["SRC0"] ?? "478")!,TOP=560.0,H=1920.0;let sh=Double(a[4])!
let s=AVURLAsset(url:URL(fileURLWithPath:a[1]));let out=URL(fileURLWithPath:a[2]);try? FileManager.default.removeItem(at:out)
let v=s.tracks(withMediaType:.video)[0],au=s.tracks(withMediaType:.audio)[0]
var fr=CIImage(contentsOf:URL(fileURLWithPath:a[3]))!;fr=fr.cropped(to:CGRect(x:0,y:fr.extent.height-H,width:1080,height:H)).transformed(by:CGAffineTransform(translationX:0,y:-(fr.extent.height-H)))
let ctx=CIContext()
// optional: a[8] = last second to keep, a[9] = seconds to hold the last frame, a[10] = patch for a white end card
let END=Double(a[8])!,HOLD=Double(a[9])!
let patch=a.count>10 ? CIImage(contentsOf:URL(fileURLWithPath:a[10]))!.transformed(by:CGAffineTransform(translationX:300,y:H-1464-38)) : nil
func white(_ i:CIImage)->Bool{var p=[UInt8](repeating:0,count:4);ctx.render(i,toBitmap:&p,rowBytes:4,bounds:CGRect(x:120,y:H-1400,width:1,height:1),format:.RGBA8,colorSpace:nil);return p[0]>240&&p[1]>240&&p[2]>240}
func compose(_ i0:CIImage)->CIImage{let i=(patch != nil && white(i0)) ? patch!.composited(over:i0):i0; // CI origin is bottom left
 let y=H-SRC0-sh;let c=i.cropped(to:CGRect(x:0,y:y,width:1080,height:sh)).transformed(by:CGAffineTransform(translationX:0,y:(H-TOP-sh)-y))
 return fr.composited(over:c).cropped(to:CGRect(x:0,y:0,width:1080,height:H))}
let r=try! AVAssetReader(asset:s);if END>0{r.timeRange=CMTimeRange(start:.zero,duration:CMTime(seconds:END,preferredTimescale:600))};let w=try! AVAssetWriter(outputURL:out,fileType:.mp4);w.shouldOptimizeForNetworkUse=true
let vo=AVAssetReaderTrackOutput(track:v,outputSettings:[kCVPixelBufferPixelFormatTypeKey as String:kCVPixelFormatType_32BGRA]);let ao=AVAssetReaderTrackOutput(track:au,outputSettings:[AVFormatIDKey:kAudioFormatLinearPCM]);r.add(vo);r.add(ao)
let vi=AVAssetWriterInput(mediaType:.video,outputSettings:[AVVideoCodecKey:AVVideoCodecType.h264,AVVideoWidthKey:1080,AVVideoHeightKey:1920,AVVideoCompressionPropertiesKey:[AVVideoAverageBitRateKey:Int(a[7])!,AVVideoProfileLevelKey:AVVideoProfileLevelH264HighAutoLevel,AVVideoMaxKeyFrameIntervalKey:90]])
let ad=AVAssetWriterInputPixelBufferAdaptor(assetWriterInput:vi,sourcePixelBufferAttributes:[kCVPixelBufferPixelFormatTypeKey as String:kCVPixelFormatType_32BGRA,kCVPixelBufferWidthKey as String:1080,kCVPixelBufferHeightKey as String:1920])
let ai=AVAssetWriterInput(mediaType:.audio,outputSettings:[AVFormatIDKey:kAudioFormatMPEG4AAC,AVSampleRateKey:44100,AVNumberOfChannelsKey:2,AVEncoderBitRateKey:112000])
w.add(vi);w.add(ai);r.startReading();w.startWriting();w.startSession(atSourceTime:.zero)
let cs=CGColorSpace(name:CGColorSpace.itur_709)!;let g=DispatchGroup();var shot=false;var done=false;var lastIm:CIImage?=nil;let pt=Double(a[5])!
g.enter();vi.requestMediaDataWhenReady(on:DispatchQueue(label:"v")){while vi.isReadyForMoreMediaData{autoreleasepool{
 guard let b=vo.copyNextSampleBuffer() else{
  if HOLD>0,let im=lastIm{var o:CVPixelBuffer?;CVPixelBufferPoolCreatePixelBuffer(nil,ad.pixelBufferPool!,&o);ctx.render(im,to:o!,bounds:im.extent,colorSpace:cs);while !vi.isReadyForMoreMediaData{usleep(1000)};ad.append(o!,withPresentationTime:CMTime(seconds:END+HOLD,preferredTimescale:600))};vi.markAsFinished();done=true;g.leave();return}
 guard let ib=CMSampleBufferGetImageBuffer(b) else{return}
 let t=CMSampleBufferGetPresentationTimeStamp(b);let im=compose(CIImage(cvPixelBuffer:ib));if HOLD>0&&t.seconds<END-0.05{lastIm=im};var o:CVPixelBuffer?;CVPixelBufferPoolCreatePixelBuffer(nil,ad.pixelBufferPool!,&o)
 ctx.render(im,to:o!,bounds:im.extent,colorSpace:cs);ad.append(o!,withPresentationTime:t)
 if !shot && t.seconds>=pt{shot=true;try! ctx.writeJPEGRepresentation(of:im,to:URL(fileURLWithPath:a[6]),colorSpace:CGColorSpace(name:CGColorSpace.sRGB)!)}}
 if done{break}}}
g.enter();ai.requestMediaDataWhenReady(on:DispatchQueue(label:"a")){while ai.isReadyForMoreMediaData{if let b=ao.copyNextSampleBuffer(){ai.append(b)}else{ai.markAsFinished();g.leave();break}}}
g.wait();let m=DispatchSemaphore(value:0);w.finishWriting{m.signal()};m.wait()
print(out.lastPathComponent,w.status == .completed ? "ok":"FAIL \(String(describing:w.error))")
